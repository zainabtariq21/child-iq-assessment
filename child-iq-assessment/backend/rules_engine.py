def evaluate_growth_level(score: int) -> str:
    if score < 5:
        return "Needs Support"
    elif 5 <= score <= 7:
        return "Moderate Growth"
    elif 8 <= score <= 20:
        return "High Growth"
