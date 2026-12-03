# Calculator

A simple and interactive web-based calculator built using HTML, CSS, and JavaScript. This project provides a basic calculator interface that allows users to perform arithmetic operations through clickable buttons.

The application features a clean layout, organized calculator buttons, and an ON/OFF control that manages when calculations can be performed. It was developed as a beginner-friendly project to practice web development fundamentals, particularly HTML structure, CSS styling, and JavaScript DOM manipulation.

## Overview

The Calculator is a browser-based application designed to perform basic mathematical calculations. Users can enter numbers and mathematical operators using the calculator interface, then evaluate their expressions using the equals button.

The application also includes a power control feature. Users must turn the calculator ON before entering expressions or performing calculations. Turning it OFF clears the display and disables further input until it is turned on again.

## Features

- **ON/OFF Controls** – Enable or disable the calculator using dedicated power buttons.
- **Number Input** – Enter numerical values using the calculator's number buttons.
- **Arithmetic Operations** – Perform addition, subtraction, multiplication, and division.
- **Percentage Operator** – Use the modulo operator represented by the `%` button.
- **Decimal Input** – Enter decimal values for calculations.
- **Calculation Display** – View entered expressions and calculation results on the display screen.
- **Error Handling** – Displays an error message when an invalid expression cannot be evaluated.
- **Interactive Interface** – Uses clickable buttons with hover effects for a more responsive user experience.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Provides the calculator structure and button layout. |
| CSS3 | Handles the calculator's appearance, layout, colors, and button styling. |
| JavaScript | Implements calculator functionality, button interactions, and arithmetic evaluation. |

## Project Structure

```text
Calculator/
│
├── index.html
├── calculator.css
├── calculator.js
└── README.md
```

### File Description

**`index.html`**

Contains the main structure of the calculator, including the display screen, number buttons, arithmetic operators, and ON/OFF controls. It also connects the CSS stylesheet and JavaScript file.

**`calculator.css`**

Defines the visual appearance of the calculator. It includes the background, calculator container, button colors, grid layout, spacing, rounded corners, and hover effects.

**`calculator.js`**

Contains the calculator's functionality and interaction logic. It manages the ON/OFF state, accepts button inputs, updates the display, evaluates mathematical expressions, and handles calculation errors.

## How to Use

1. Clone or download this repository.
2. Open the project folder.
3. Locate the `index.html` file.
4. Open `index.html` using your preferred web browser.
5. Click the **ON** button to activate the calculator.
6. Enter numbers and select mathematical operators.
7. Press the **=** button to calculate the result.
8. Click **OFF** to clear the display and deactivate the calculator.

## Supported Operations

The calculator currently supports the following operators:

| Operator | Description | Example |
|---|---|---|
| `+` | Addition | `5 + 3 = 8` |
| `-` | Subtraction | `9 - 4 = 5` |
| `*` | Multiplication | `6 * 2 = 12` |
| `/` | Division | `10 / 2 = 5` |
| `%` | Modulo (remainder) | `10 % 3 = 1` |
| `.` | Decimal input | `5.5 + 2 = 7.5` |

## Installation

No additional software, frameworks, libraries, or package installations are required.

The project uses standard web technologies and runs directly in a modern web browser.

```bash
# Clone the repository
git clone https://github.com/clrkrio-dev/Calculator.git

# Navigate to the project directory
cd Calculator
```

Open `index.html` in your browser to start using the calculator.

## Learning Objectives

This project was created to practice and strengthen fundamental web development skills, including:

- Understanding the structure of an HTML document.
- Creating and organizing interactive elements using HTML.
- Applying CSS Grid and Flexbox for interface layouts.
- Styling buttons and implementing hover effects.
- Using JavaScript functions to handle user interactions.
- Manipulating HTML elements through the DOM.
- Managing application states using JavaScript variables.
- Implementing basic arithmetic expression evaluation.
- Handling errors using JavaScript `try...catch`.

## Future Improvements

Potential improvements for future versions include:

- Add a clear button to remove the current expression.
- Implement backspace functionality.
- Add keyboard input support.
- Improve expression validation and calculation security.
- Add a calculation history feature.
- Improve responsiveness for mobile devices.
- Add additional mathematical operations.

## Author

**John Clarke Ballega**

Information Technology Student | Aspiring Machine Learning Engineer and Full-Stack Developer

- GitHub: [@clrkrio-dev](https://github.com/clrkrio-dev)
- Portfolio: [https://clrkrio-dev.github.io/portfolio/](https://clrkrio-dev.github.io/portfolio/)

---

This project is part of my continuous learning journey in web development. It represents my practice in building interactive applications using fundamental programming concepts and standard web technologies.
