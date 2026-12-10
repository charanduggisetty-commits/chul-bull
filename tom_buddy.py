"""Kid-safe conversational Q&A engine for CHUL BULL's Talking Tom Buddy."""

from __future__ import annotations

import re
from typing import Any

import db

_MATH_BINARY_RE = re.compile(
    r"(-?\d+(?:\.\d+)?)\s*([+\-*/x×÷]|plus|minus|times|divided by)\s*(-?\d+(?:\.\d+)?)",
    re.IGNORECASE,
)
_HALF_RE = re.compile(r"\bhalf\s+of\s+(-?\d+(?:\.\d+)?)\b", re.IGNORECASE)
_DOUBLE_RE = re.compile(r"\bdouble\s+(?:of\s+)?(-?\d+(?:\.\d+)?)\b", re.IGNORECASE)

_STOP_WORDS = {
    "what", "is", "are", "the", "a", "an", "in", "on", "of", "to", "for",
    "how", "why", "who", "which", "when", "where", "do", "does", "can", "you",
    "tell", "me", "about", "please", "tom", "talking", "with", "and", "from",
    "my", "favourite", "favorite",
}

_ANIMAL_FACTS = {
    "bear": "Bears like Pip love berries, honey, and cosy woodland naps!",
    "owl": "Owls like Hootie can turn their heads almost all the way around to spot stars!",
    "rabbit": "Rabbits like Clover have super strong ears that wiggle to hear tiny footsteps!",
    "cat": "Cats purr when they feel happy and calm—just like me right now! Meow!",
    "dog": "Dogs are loyal buddies who can smell treats from super far away!",
    "lion": "A lion's gentle cub grows into the brave king of the grasslands!",
    "elephant": "Elephants use their trunks to sip water, pick fruit, and give hugs!",
    "tiger": "Every single tiger has its own unique stripe pattern, like a fingerprint!",
    "peacock": "Peacocks fan out shimmering blue and green feathers that look like a rainbow!",
    "dolphin": "Dolphins whistle friendly names to each other under the ocean waves!",
    "butterfly": "Butterflies taste sweet flowers with their tiny feet!",
    "dinosaur": "Gentle plant-eating dinosaurs like Brachiosaurus grew taller than a treehouse!",
}

_COLOUR_RESPONSES = {
    "red": "Red like Pip's cosy scarf and juicy woodland strawberries!",
    "blue": "Blue like Whispering Woods' morning sky and sparkling rivers!",
    "green": "Green like fresh oak leaves, mossy hills, and crispy clover!",
    "yellow": "Yellow like the smiling sun and buzzing honeybees!",
    "gold": "Gold like bright reward stars and Pip's shiny acorn!",
    "pink": "Pink like soft spring blossoms and warm sunrise clouds!",
    "purple": "Purple like twilight lanterns and sweet wild plums!",
    "orange": "Orange like autumn maple leaves and crunchy carrots!",
    "rainbow": "A whole rainbow! Every single colour shines bright together!",
}


def _format_num(value: float) -> str:
    if abs(value - round(value)) < 1e-9:
        return str(int(round(value)))
    return f"{value:.2f}".rstrip("0").rstrip(".")


def _try_solve_math(text: str) -> str | None:
    half_match = _HALF_RE.search(text)
    if half_match:
        num = float(half_match.group(1))
        return f"Meow! Half of {_format_num(num)} is {_format_num(num / 2)}! Great maths thinking!"

    double_match = _DOUBLE_RE.search(text)
    if double_match:
        num = float(double_match.group(1))
        return f"Purr-fect! Double of {_format_num(num)} is {_format_num(num * 2)}!"

    m = _MATH_BINARY_RE.search(text)
    if not m:
        return None
    left = float(m.group(1))
    op = m.group(2).lower().strip()
    right = float(m.group(3))

    if op in ("+", "plus"):
        ans = left + right
        sym = "+"
    elif op in ("-", "minus"):
        ans = left - right
        sym = "−"
    elif op in ("*", "x", "×", "times"):
        ans = left * right
        sym = "×"
    else:
        if right == 0:
            return "Ooh! Even clever cats cannot divide by zero! Try dividing by 1, 2, or 3!"
        ans = left / right
        sym = "÷"
    return f"Meow-velous maths! {_format_num(left)} {sym} {_format_num(right)} = {_format_num(ans)}!"


def _match_curriculum_question(text: str) -> dict[str, Any] | None:
    tokens = {
        tok
        for tok in re.findall(r"[a-z0-9]+", text.lower())
        if len(tok) >= 3 and tok not in _STOP_WORDS
    }
    if not tokens:
        return None

    best_score = 0
    best_q: dict[str, Any] | None = None
    for q in db.list_questions():
        haystack = f"{q['prompt']} {' '.join(q['options'])} {q['fun_fact']}".lower()
        score = sum(2 if tok in q["prompt"].lower() else 1 for tok in tokens if tok in haystack)
        if score > best_score:
            best_score = score
            best_q = q

    if best_q and best_score >= 2:
        return best_q
    return None


def _pack_response(
    reply: str,
    tom_question: str,
    followups: list[str],
    mood: str = "happy",
    clip_id: str = "",
) -> dict[str, Any]:
    return {
        "reply": f"{reply} {tom_question}".strip(),
        "answer_text": reply,
        "tom_question": tom_question,
        "followups": followups,
        "mood": mood,
        "clip_id": clip_id,
    }


def answer_child_question(raw_question: str, language: str = "en") -> dict[str, Any]:
    """Return a warm, two-way Talking Tom reply with a friendly question back to the child."""
    cleaned = db._assert_child_safe_text(db._clean_text(raw_question, 160), "question")
    if not cleaned:
        raise ValueError("Please type or say a question for Talking Tom!")

    low = cleaned.lower()

    # 1. Greetings & friendly chat
    if any(g in low for g in ("hello", "hi ", "hey", "namaskaram", "namaste", "good morning", "good evening")) or low in ("hi", "hey"):
        if language == "te":
            return _pack_response(
                "నమస్కారం నేస్తమా! నేను నీ ఫ్రెండ్ టాకింగ్ టామ్.",
                "నీకు ఇష్టమైన జంతువు ఏమిటి, లేక ఒక సరదా కామెడీ డైలాగ్ వింటావా?",
                ["నాకు ఏనుగు అంటే ఇష్టం! 🐘", "Don't mess with the fire! 🔥", "What is 8 + 7?", "Ask me a riddle! 🧩"],
                mood="happy",
                clip_id="pola_adiripola",
            )
        return _pack_response(
            "Meow and hello, little explorer! I'm Talking Tom!",
            "What is your favourite animal, or would you like a fun puzzle?",
            ["My favourite animal is a Bear! 🐻", "Ask me a fun riddle! 🧩", "Don't mess with the fire! 🔥", "What is 9 + 6?"],
            mood="happy",
            clip_id="pola_adiripola",
        )

    if "how are you" in low:
        return _pack_response(
            "I'm purring happily in Whispering Woods! Ready to learn, sing rhymes, and giggle with you!",
            "How are YOU feeling today, superstar?",
            ["I feel happy! 🌟", "Tell me a joke!", "What is 12 + 8?", "Sing a rhyme! 🎵"],
            mood="happy",
        )

    if "happy" in low or "excited" in low or "great" in low or "good" == low:
        return _pack_response(
            "Yay!! Seeing you happy makes Pip, Hootie, Clover, and me dance with joy!",
            "Want to try a quick maths puzzle or hear a funny dialogue clip?",
            ["Ask me a fun riddle! 🧩", "What is 7 + 5?", "Don't mess with the fire! 🔥", "My favourite colour is blue! 💙"],
            mood="laugh",
            clip_id="pola_adiripola",
        )

    if "thank" in low or "polite" in low or "sunnithamaina" in low or "bhasha" in low:
        return _pack_response(
            "Oh my, what sweet and polite manners you have! Thank you, little champion!",
            "Which storybook character would you share your snack with—Pip, Hootie, or Clover?",
            ["Share with Pip! 🐻", "Share with Clover! 🐰", "What is 6 + 4?", "Tell me a joke!"],
            mood="laugh",
            clip_id="sunnithamaina_bhasha",
        )

    if "your name" in low or "who are you" in low:
        return _pack_response(
            "I'm Talking Tom, Pip the Bear's playful buddy in CHUL BULL!",
            "What nickname or animal buddy name do you like best?",
            ["My favourite animal is a Lion! 🦁", "Ask me a fun riddle! 🧩", "Why does rain fall?", "Don't mess with the fire! 🔥"],
            mood="happy",
        )

    # 2. Fire / Hero Dialogue & Comedy Clips
    if any(w in low for w in ("fire", "mess", "hero", "dialogue", "brahmanandam", "bhasha")):
        return _pack_response(
            "Haha! Hero dialogue time! Remember: always stay safe around real fire, and have big laughs with comedy dialogues!",
            "Do you want another funny reaction, or shall I ask you a cool science riddle?",
            ["Ask me a fun riddle! 🧩", "Tell me a joke!", "What is 10 + 15?", "Why does rain fall?"],
            mood="laugh",
            clip_id="dont_mess_fire",
        )

    if any(w in low for w in ("joke", "funny", "laugh", "comedy", "meme")):
        return _pack_response(
            "Why did the teddy bear say no to dessert? Because she was already stuffed! Hehe!",
            "Did that make you smile? Want a fire hero dialogue or a brain riddle next?",
            ["Don't mess with the fire! 🔥", "Ask me a fun riddle! 🧩", "How do bees make honey?", "What is 14 - 5?"],
            mood="laugh",
            clip_id="inkoka_saari_anu",
        )

    # 3. Friendly Riddles Asked by Tom + Answering Kid's Replies
    if any(w in low for w in ("riddle", "quiz me", "ask me", "puzzle")):
        return _pack_response(
            "Ooh, riddle time! Here is one for you: What jumps into the sky when it rains, wears seven bright colours, and has no legs?",
            "Can you guess the answer?",
            ["A Rainbow! 🌈", "A Cloud! ☁️", "Ask me a maths question!", "Tell me a joke!"],
            mood="curious",
        )

    if "rainbow" in low and ("favourite" not in low and "favorite" not in low):
        return _pack_response(
            "Ding ding ding! YES, a Rainbow! Sunlight shines through tiny raindrops to paint seven magic colours!",
            "Which colour in the rainbow is YOUR favourite?",
            ["My favourite colour is blue! 💙", "My favourite colour is gold! ⭐", "Ask me another question!", "What is 8 + 7?"],
            mood="laugh",
            clip_id="pola_adiripola",
        )

    # 4. Kid answering Tom's question about animals, colours, or characters
    for animal, fact in _ANIMAL_FACTS.items():
        if animal in low and "honey" not in low:
            return _pack_response(
                f"Ooh, a {animal}! {fact}",
                f"If a {animal} rode a bright red toy car with you, where would you drive first?",
                ["To Whispering Woods! 🌳", "To the moon & stars! 🚀", "What is 5 × 3?", "Tell me a joke!"],
                mood="happy",
                clip_id="pola_adiripola",
            )

    for colour, c_reply in _COLOUR_RESPONSES.items():
        if colour in low:
            return _pack_response(
                f"Wonderful choice! {c_reply}",
                "What sound does your happy heart make when we learn together—a piano song or a comedy clap?",
                ["Sing a rhyme! 🎵", "Don't mess with the fire! 🔥", "Ask me a fun riddle! 🧩", "How do bees make honey?"],
                mood="happy",
            )

    # 5. Toys, cars, bikes, rhymes & stories
    if any(w in low for w in ("car", "bike", "toy", "race", "moon", "woods")):
        return _pack_response(
            "Vroom vroom! Pip's yellow bike and red toy car are parked right outside Story World!",
            "Shall we count 4 car wheels + 2 bike wheels together? What does 4 + 2 equal?",
            ["What is 4 + 2?", "What is 8 + 7?", "Sing a rhyme! 🎵", "Ask me a fun riddle! 🧩"],
            mood="happy",
        )

    if any(w in low for w in ("rhyme", "song", "sing", "music", "piano")):
        return _pack_response(
            "I love singing Twinkle Twinkle Little Star and Wheels on the Bus! Visit Story Time or tap the rainbow piano keys!",
            "Which song do you love singing louder—Twinkle Twinkle or Old MacDonald?",
            ["Twinkle Twinkle! ⭐", "Tell me a joke!", "Which planet is our home?", "What is 6 + 6?"],
            mood="happy",
            clip_id="pola_adiripola",
        )

    if any(w in low for w in ("story", "pip", "hootie", "clover")):
        return _pack_response(
            "Pip the Bear shares golden acorns, Hootie counts twilight stars, and Clover pours warm berry tea!",
            "If you wrote a story tonight, what superpower would your woodland friend have?",
            ["Flying above stars! 🌟", "Super kindness! 💛", "Ask me a fun riddle! 🧩", "Don't mess with the fire! 🔥"],
            mood="happy",
        )

    # 6. Safe Arithmetic Solver
    math_reply = _try_solve_math(cleaned)
    if math_reply:
        return _pack_response(
            math_reply,
            "You're a maths wizard! Ready to try double of 6, or ask me a science question?",
            ["Double of 6", "What is 15 - 4?", "Why does rain fall?", "Ask me a fun riddle! 🧩"],
            mood="laugh",
            clip_id="pola_adiripola",
        )

    # 7. Verified Curriculum Q&A Match (GK, Maths, Science, Nature)
    matched = _match_curriculum_question(cleaned)
    if matched:
        correct_opt = matched["options"][matched["correct_index"]]
        return _pack_response(
            f"Great question! The answer is {correct_opt}. {matched['fun_fact']}",
            "Isn't our world amazing? What curious thing would you like to discover next?",
            ["How do bees make honey?", "Which planet is our home?", "Ask me a fun riddle! 🧩", "What is 9 + 8?"],
            mood="happy",
        )

    # 8. Gentle encouraging fallback that STILL asks a friendly question
    return _pack_response(
        f"Ooh, '{cleaned}' sounds super interesting! I'm still learning about that one.",
        "While we explore CHUL BULL together, can you tell me your favourite animal or try a maths sum like 8 + 7?",
        ["My favourite animal is a Bear! 🐻", "What is 8 + 7?", "Ask me a fun riddle! 🧩", "Don't mess with the fire! 🔥"],
        mood="curious",
    )
