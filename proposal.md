# Final Project Proposal

*Extracted from `Final Project Proposal (1).pdf` (26 pages)*

---

## Project Options Overview

1. **Think Before You Trust** — *Development and Evaluation of a Social Engineering Awareness Program*
   - Type: Awareness research study and training package (Training Program)
   - Programming: Not required
2. **Phish or Legit?** — *Development and Evaluation of an Interactive Cybersecurity Training Application*
   - Type: Interactive cybersecurity training application (Social Engineering Application)
   - Programming: Required
3. **Cyber Choices** — *Design and Evaluation of a Branching Cybersecurity Simulation Game*
   - Type: Branching cybersecurity simulation game (Simulation Game)
   - Programming: Optional

---

## General Requirements

### Proposal

Submit a 1–2 page proposal containing:
- **Project title and selected option.**
- **Problem and intended audience.**
- **Two to four measurable objectives.**
- **Planned output and scope.**
- **Connection to cybersecurity concept.**
- **Method for testing or evaluation.**
- **Member responsibilities and weekly schedule.**

### Project Paper

| Part | Required content |
|---|---|
| **Introduction** | Problem, audience, objectives, scope, and limitations. |
| **Background** | Relevant textbook concepts and supporting research. |
| **Methodology** | How you developed, conducted, and evaluated the project. |
| **Output and results** | The completed work, evidence, findings, and revisions. |
| **Discussion** | Interpretation, limitations, and connection to the four modules. |
| **Conclusion and recommendations** | What the project achieved and what should be improved. |

*Sources & Citations:* Use the textbook and at least three credible supporting sources. Cite borrowed ideas, images, code, and other materials.

### Individual Participation

Assign responsibilities such as coordination, research, content development, programming or production, and evaluation. Responsibilities may overlap.

### Ethical Project Conduct

- Use fictional identities, messages, organizations, and records unless your professor approves otherwise.
- Obtain consent from testers, keep their feedback anonymous where possible, and allow them to withdraw.
- Do not collect passwords, run malware, test external systems without authorization, or impersonate real people to deceive uninformed participants.

---

## Option 01: Think Before You Trust

**Project goal:** Investigate whether a short training program you create helps participants recognize social engineering attempts and choose appropriate responses.

### Steps

1. **Identify a focused problem.**
   Select three or four situations relevant to your audience, such as fake scholarship announcements, suspicious account notifications, impersonated school personnel, or fraudulent job messages.
2. **Research the topic.**
   Use the textbook and credible supporting sources to explain the attack techniques, exposed information, warning signs, and recommended responses.
3. **Develop a 15–20-minute training session.**
   Include an explanation of social engineering, realistic examples, relevant network concepts, and an interactive activity. Teach participants how to verify a request and report concerns.
4. **Prepare two assessment sets.**
   Create a pre-assessment and a post-assessment with 10 scenario-based items each. Both sets should cover the same skills and have similar difficulty, but use different examples. Each item must ask participants to identify a risk or choose an action. Include legitimate situations as well as suspicious ones so that participants cannot succeed simply by rejecting every message.
5. **Pilot your materials.**
   Ask two or three volunteers to check whether the instructions and scenarios are understandable. Revise unclear items before conducting the main session.
6. **Conduct the study.**
   Aim for 15–25 consenting participants, subject to your professor's approval. Administer the pre-assessment, deliver the training, and administer the post-assessment under similar conditions.
7. **Analyze and interpret the results.**
   Compare overall scores and performance by topic. Identify which concepts improved and which remained difficult.

### Research Materials

1. Participant information and consent statement.
2. Pre-assessment and post-assessment.
3. Answer keys with explanations.
4. Training slides and activity materials.
5. Anonymized results spreadsheet.
6. Charts showing the findings.

### Analysis & Discussion

1. Average scores before and after training.
2. Number of participants whose scores increased, stayed the same, or decreased.
3. Most frequently misunderstood scenarios.
4. Possible explanations for the results.
5. Limitations, including sample size, participant selection, and assessment differences.
6. A positive result is not required.

### Final Presentation & Scope Limit

- **Final presentation:** Present the research question, demonstrate part of your training, explain your results, and defend your conclusions.
- **Scope limit:** This is a classroom study using openly presented scenarios. Do not send deceptive messages to uninformed people or collect real credentials.

---

## Option 02: Phish or Legit?

**Project goal:** Build a working application that teaches users to evaluate digital communications and make informed security decisions.

### What Your Group Must Build

Create a web or desktop application containing **at least 15 original scenarios**, distributed across **at least four categories**:
- Email
- SMS or messaging applications
- Social media
- Websites or account notifications

Include **at least five legitimate scenarios**. The user must examine the available evidence instead of assuming every example is malicious.

The interface should work reliably on the devices you will use for testing and presentation.

### Required Features

| Feature | Minimum requirement |
|---|---|
| **Instructions** | Explain how to use the application and what users will learn. |
| **Scenario display** | Present enough context to make a reasonable decision. |
| **User decisions** | Let users classify the scenario and choose an appropriate action. |
| **Feedback** | Explain the relevant evidence, attack technique, and recommended response. |
| **Results** | Show the final score and topics needing improvement. |
| **Review** | Allow users to revisit incorrect answers and their explanations. |
| **Content structure** | Store scenarios in a structured format, such as JSON, a database, or an equivalent data structure. |

### Requirements & Process

1. Identify the target users and learning objectives.
2. Prepare the scenario bank and answer explanations.
   - For each scenario, document:
     1. Intended audience and context.
     2. Correct classification and appropriate action.
     3. Evidence supporting the answer.
     4. Attack or manipulation technique, where applicable.
     5. Relevant course concepts.
     6. Explanation shown to the user.
3. Draw the interface and application flow.
4. Build the working prototype.
5. Check scoring, navigation, feedback, and result calculations.
6. Conduct usability testing with at least eight users outside the development group.
   - Record whether users can:
     - Understand the instructions.
     - Complete the application.
     - Understand the feedback.
     - Find and review their results.
7. Revise the application based on testing.
   - Collect brief feedback about confusing scenarios and interface problems. Document at least three improvements made after testing, or explain clearly if testing identified fewer issues.
   - Also report simple learning-related observations, such as the scenarios most often answered incorrectly. Usability feedback alone does not establish that the application improves cybersecurity knowledge.

### Final Outputs

- Working application and source code.
- Scenario bank and answer explanations.
- Installation or launch instructions.
- Testing records and revision log.
- Short user guide.
- Project paper.

### Final Presentation & Scope Limit

- **Final presentation:** Run the application live, explain selected scenarios, show the results screen, and discuss the revisions made after testing. Every member must explain their contribution.
- **Scope limit:** A focused, reliable application is sufficient. User registration, online deployment, AI features, and complex administration dashboards are optional and earn no automatic additional credit.

---

## Option 03: Cyber Choices

**Project goal:** Create a playable game in which players make security decisions for a fictional organization and experience the consequences.

### Possible Settings

Choose one setting, such as:
- A college preparing for enrollment.
- A barangay office handling community requests.
- A small business launching an online service.
- A student organization preparing a major event.

The story must have a clear objective, such as completing enrollment safely, protecting organizational records, or maintaining operations during an incident.

### Allowed Formats

- A programmed digital game.
- An interactive slide-based game.
- A tabletop game using cards, boards, records, and decision sheets.

All formats must meet the same content, branching, and testing requirements.

### Required Game Elements

| Element | Minimum requirement |
|---|---|
| **Connected story** | One organization, a clear player objective, and a developing incident or series of related problems. |
| **Decision points** | At least 12 meaningful decisions, each with two or more choices. |
| **Branching** | At least three decisions that change later events, available evidence, or choices. |
| **Endings** | At least three distinct endings determined by player decisions. |
| **Consequences** | Explain how decisions affect security and the organization's objective. |
| **Debrief** | Explain the key decisions and connect them to cybersecurity concepts. |
| **Playtime** | Approximately 20–30 minutes, excluding the debrief. |

*Note:* A decision is meaningful when it requires players to interpret evidence or balance consequences. A sequence of unrelated multiple-choice questions does not meet the requirement.

### Example of Meaningful Branching

Players receive an urgent request that appears to come from a department head. They may approve it, verify through an established contact, or delay it without follow-up. Their decision should affect what happens later, for example, whether information is released, whether a legitimate task is delayed, or whether a suspicious request is identified.

### What Your Group Must Do

- Define the audience, learning objectives, setting, and player objective.
- Map the story branches and endings.
- Develop decision points, evidence, consequences, and explanations.
- Build an early playable version. Conduct at least two playtesting sessions with different players, involving at least eight testers in total.
- Record confusing rules, unclear choices, timing problems, and unintended shortcuts.
- Revise the game and prepare the final materials.

### Final Outputs

- Complete playable game.
- Player instructions.
- Facilitator guide or digital user guide.
- Story map showing branches and endings.
- Decision key explaining consequences and course connections.
- Playtesting records and revision log.
- Project paper.

### Final Presentation & Scope Limit

- **Final presentation:** Conduct a 5–7 minute sample playthrough, show how a different choice changes a later event, and explain the educational purpose of your design.
- **Scope limit:** Keep the number of characters, rules, and resources manageable. Technical accuracy, meaningful decisions, and clear instructions matter more than elaborate artwork.
