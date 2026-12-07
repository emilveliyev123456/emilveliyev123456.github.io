import math


def parse_number(raw_value, operand_name):
    try:
        value = float(raw_value)
    except ValueError as error:
        raise ValueError(f"{operand_name} must be a number.") from error
    if not math.isfinite(value):
        raise ValueError(f"{operand_name} must be a finite number.")
    return value


def calculate(left, operator, right):
    if operator not in ("+", "-", "*", "/"):
        raise ValueError("Operator must be one of +, -, *, or /.")
    if operator == "/" and right == 0:
        raise ValueError("Cannot divide by zero.")

    if operator == "+":
        result = left + right
    elif operator == "-":
        result = left - right
    elif operator == "*":
        result = left * right
    else:
        result = left / right

    if not math.isfinite(result):
        raise ValueError("The result is too large to represent.")
    return result


def format_number(value):
    return format(value, ".10g")


def main():
    try:
        left = parse_number(input("First number: "), "First operand")
        operator = input("Operator (+, -, *, /): ").strip()
        right = parse_number(input("Second number: "), "Second operand")
        result = calculate(left, operator, right)
    except ValueError as error:
        print(f"Error: {error}")
        return 1

    print(f"Result: {format_number(left)} {operator} {format_number(right)} = {format_number(result)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
