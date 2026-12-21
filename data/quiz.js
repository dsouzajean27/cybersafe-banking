const QUIZZES = [
  {
    id: "phishing",
    title: "Phishing",
    icon: "📧",
    summary: "Can you spot a suspicious email?",
    questions: [
      {
        text: "An unexpected email from \"IT Support\" asks you to verify your password through a link. What should you do?",
        options: [
          "Click the link and verify quickly",
          "Reply and ask if it is real",
          "Do not click, and report it through the approved channel",
          "Forward it to colleagues to warn them"
        ],
        correct: 2,
        explanation: "Never use links in unexpected password requests. Report the email so the security team can act on it.",
        topic: "phishing"
      },
      {
        text: "Which of these is a common warning sign of a phishing email?",
        options: [
          "A message claiming your account will be closed today unless you act",
          "A sender address that matches the company's known domain",
          "An email that arrives during office hours",
          "A message with no attachments"
        ],
        correct: 0,
        explanation: "Urgency and threats are used to make you act before you think.",
        topic: "phishing"
      },
      {
        text: "You opened an attachment from a suspicious email. What is the first thing to do?",
        options: [
          "Delete the email and carry on working",
          "Restart your computer",
          "Forward the email to IT as an attachment",
          "Disconnect from the network and contact the security team"
        ],
        correct: 3,
        explanation: "Disconnecting limits the spread of any malware while the security team investigates.",
        topic: "phishing"
      }
    ]
  },

  {
    id: "passwords",
    title: "Passwords and MFA",
    icon: "🔑",
    summary: "Test your account security habits.",
    questions: [
      {
        text: "Which of these passwords is the strongest?",
        options: [
          "Password@123",
          "Rahul1990",
          "Blue-Lamp-River-Train-47",
          "Summer2024!"
        ],
        correct: 2,
        explanation: "Long passphrases of unrelated words are harder to guess than short passwords with simple substitutions.",
        topic: "passwords"
      },
      {
        text: "A caller says they are from IT and asks for the OTP sent to your phone. What should you do?",
        options: [
          "Give it, since they work for the bank",
          "Refuse, and report the call",
          "Give only the first three digits",
          "Ask them to call back, then give it"
        ],
        correct: 1,
        explanation: "No genuine IT staff member will ever need your OTP. Report the call.",
        topic: "passwords"
      },
      {
        text: "What does multi-factor authentication (MFA) do?",
        options: [
          "Makes your password longer",
          "Stores all your passwords safely",
          "Blocks all suspicious emails",
          "Asks for a second proof of identity in addition to your password"
        ],
        correct: 3,
        explanation: "Even if your password is stolen, the attacker still needs the second factor.",
        topic: "passwords"
      }
    ]
  },

  {
    id: "usb",
    title: "USB and removable media",
    icon: "💾",
    summary: "What to do with unknown devices.",
    questions: [
      {
        text: "You find a USB drive in the office lobby. What should you do?",
        options: [
          "Plug it into your work computer to find the owner",
          "Hand it to the security team without plugging it in",
          "Plug it into your personal laptop instead",
          "Leave it where it is and ignore it"
        ],
        correct: 1,
        explanation: "Found drives may be planted by attackers. The security team can inspect them safely.",
        topic: "usb"
      },
      {
        text: "Why are unknown USB drives risky?",
        options: [
          "They can carry malware that runs when plugged in",
          "They slow down your computer",
          "They use too much power",
          "They are easy to lose"
        ],
        correct: 0,
        explanation: "Malware on a USB drive can run automatically and spread into the network.",
        topic: "usb"
      },
      {
        text: "You plugged in an unknown USB drive by mistake. What is the first step?",
        options: [
          "Open the files to see what is on it",
          "Format the drive",
          "Disconnect from the network and report it",
          "Ignore it if the antivirus shows no alert"
        ],
        correct: 2,
        explanation: "Act first and report quickly. Antivirus does not catch everything.",
        topic: "usb"
      }
    ]
  }
];