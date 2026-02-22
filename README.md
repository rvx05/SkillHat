# Testify: Adaptive AI Study Companion

## Motivation and Project Description
Static study materials, such as PDF worksheets and textbook questions, are often outdated and fail to provide real-time feedback. Students frequently struggle to identify their specific knowledge gaps or track their progress over time. **Testify** addresses this by providing an intelligent, adaptive platform that "remembers" user performance. It utilizes Artificial Intelligence to convert raw course notes into interactive quizzes, employing spaced repetition algorithms to ensure users master difficult concepts through targeted practice.

## Key Features
*   **Image-to-Quiz:** Instantly convert uploaded images of notes or syllabi into interactive quizzes.
*   **Smart Tracking:** The system records every answer, creating a database of user strengths and weaknesses.
*   **Spaced Repetition:** An algorithm prioritizes questions answered incorrectly, ensuring they appear more frequently until mastery is achieved.
*   **Analytics Dashboard:** A visual representation of learning progress, highlighting specific topics that require further review.

## Installation
To run this project locally, follow these steps:

### Prerequisites
*   Node.js (v14 or higher)
*   Python 3.9+ or Node.js (depending on Backend choice)
*   Docker (for PostgreSQL/MongoDB database)

### Setup Steps

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/EECS3311W26/testify.git
    cd testify
    ```

2.  **Database Setup:**
    Start the database container using Docker.
    ```bash
    docker-compose up -d db
    ```

3.  **Backend Setup:**
    Navigate to the backend directory and install dependencies.
    ```bash
    cd backend
    npm install
    # or if using Python: pip install -r requirements.txt
    npm start
    # or: python main.py
    ```

4.  **Frontend Setup:**
    Open a new terminal, navigate to the frontend directory, and start the client.
    ```bash
    cd frontend
    npm install
    npm start
    ```

## Contribution
We follow the **Agile** workflow and welcome contributions. To contribute:

1.  Navigate to the **Product Backlog** (Issues tab) and select a task.
2.  Create a new branch for your feature: `git checkout -b feature/your-feature-name`.
3.  Commit your changes with clear messages.
4.  Push your branch to the repository.
5.  Open a **Pull Request** for code review.
