# Viswanadh-Portfolio
# Menuga Sai Venkata Viswanadh — AI/ML Portfolio

A personal portfolio website for **Menuga Sai Venkata Viswanadh**, an Artificial Intelligence and Machine Learning student. The site showcases projects, technical skills, certifications, education, and an interactive browser-based message classifier.

Built with **HTML, CSS, and JavaScript**.

## Features

- Responsive personal portfolio layout
- About Me, education, skills, and coursework sections
- Featured projects section
- Certifications and badges section
- Contact section with a message form
- Interactive AI demo: **Message Classifier**
- Client-side spam/phishing message scoring
- Navigation for Resume, Projects, AI Demo, Certifications, and Contact

## Interactive AI Demo

The **Message Classifier** is a lightweight, Naive Bayes-inspired scoring tool that runs entirely in the browser.

### How it works

1. The user enters a message.
2. JavaScript tokenizes the input.
3. The text is compared against spam and phishing keyword lexicons.
4. The app produces:
   - A risk score
   - A classification explanation

### Example inputs

- `"Congratulations! You won a free iPhone. Click here to claim your prize now."`
- `"Hey, are we still meeting for lunch tomorrow?"`

The classifier is intended as a demonstration of keyword-based risk scoring and does not send user input to a server.

## Tech Stack

| Area | Technologies |
|---|---|
| Front-end | HTML, CSS, JavaScript |
| AI demo | Client-side JavaScript |
| Classification approach | Naive Bayes-inspired keyword scoring |
| Hosting | Static website / GitHub Pages compatible |

## Project Structure

```text
.
├── index.html
├── README.md
└── assets/          # Add CSS, JavaScript, images, and resume files here
```

## Getting Started

### Prerequisites

You only need a modern web browser to run the project.

### Run locally

1. Download or clone the repository.
2. Open `index.html` in your browser.

```bash
# Example: clone the repository
git clone [https://github.com/your-username/your-repository-name.git](https://github.com/your-username/your-repository-name.git)
cd your-repository-name

# Open the website
open index.html
```

On Windows, you can double-click `index.html` or run:

```bash
start index.html
```

## Deployment

This is a static website, so it can be deployed easily using:

- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting
- Any static web hosting service

### GitHub Pages

1. Push the project files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Select the branch and folder containing `index.html`, usually `main` and `/root`.
4. Save the settings.
5. Open the generated GitHub Pages URL.

## Customization

You can update the following directly in `index.html`:

- Name, role, and bio
- CGPA, project count, and certification count
- Skills and technologies
- Featured projects
- Certification badges
- Contact details and social links
- Resume download link

## Future Improvements

- Add detailed project pages with GitHub and live-demo links
- Store project data in a JSON file for easier updates
- Improve the classifier using a trained machine-learning model
- Add dark/light theme support
- Add animations and improved accessibility features
- Connect the contact form to a backend or email service

## License

This project is for personal portfolio use. You may adapt the structure and design for your own portfolio.

## Author

**Menuga Sai Venkata Viswanadh**  
Artificial Intelligence and Machine Learning Student  
Open to internships and opportunities in AI, ML, and software development.
