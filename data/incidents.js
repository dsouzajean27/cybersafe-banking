const INCIDENTS = [
  {
    id: "phishing",
    title: "Suspicious email / Phishing",
    icon: "📧",
    description: "You received an email that looks unusual or asks for something risky.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Did you click a link or open an attachment in the email?",
        options: [
          { label: "No, I only read it", next: "q2" },
          { label: "Yes, I clicked a link", next: "q3" },
          { label: "Yes, I opened an attachment", next: "out_attachment" }
        ]
      },
      q2: {
        type: "question",
        text: "Did the email ask for passwords, OTPs or urgent payments?",
        options: [
          { label: "Yes", next: "out_credential_request" },
          { label: "No, it just looks suspicious", next: "out_suspicious_only" }
        ]
      },
      q3: {
        type: "question",
        text: "Did you enter any password or personal details on the page that opened?",
        options: [
          { label: "Yes", next: "out_credentials_entered" },
          { label: "No", next: "out_clicked_only" }
        ]
      },

      out_suspicious_only: {
        type: "outcome",
        classification: "Suspected phishing attempt (no interaction)",
        severity: "low",
        immediateActions: ["Do not reply to the email.", "Do not click any links."],
        dos: ["Report the email using the approved channel.", "Delete it after reporting."],
        donts: ["Do not forward it to colleagues.", "Do not reply to the sender."],
        reportChecklist: ["Sender address", "Subject line", "Time received"],
        escalate: false,
        playbookId: "phishing"
      },
      out_credential_request: {
        type: "outcome",
        classification: "Phishing attempt requesting credentials or payment",
        severity: "medium",
        immediateActions: [
          "Do not reply or follow any instructions in the email.",
          "Do not share any password, OTP or payment details."
        ],
        dos: [
          "Report the email using the approved channel straight away.",
          "Warn your immediate team without forwarding the email."
        ],
        donts: [
          "Do not click links or open attachments.",
          "Do not call numbers listed in the email."
        ],
        reportChecklist: ["Sender address", "Subject line", "Time received", "What the email asked for"],
        escalate: false,
        playbookId: "phishing"
      },

      out_attachment: {
        type: "outcome",
        classification: "Possible malware from a phishing attachment",
        severity: "high",
        immediateActions: [
          "Disconnect your device from the network (unplug the cable or turn off Wi-Fi).",
          "Do not shut down the device unless told to.",
          "Contact the security team immediately."
        ],
        dos: [
          "Note the attachment name and the time you opened it.",
          "Wait for instructions from the security team."
        ],
        donts: [
          "Do not open the attachment again.",
          "Do not forward the email or attachment to anyone.",
          "Do not try to clean the device yourself."
        ],
        reportChecklist: ["Sender address", "Attachment file name", "Time you opened it", "Any unusual behaviour since"],
        escalate: true,
        playbookId: "phishing"
      },

      out_clicked_only: {
        type: "outcome",
        classification: "Phishing link clicked, no details entered",
        severity: "medium",
        immediateActions: [
          "Close the page without entering anything.",
          "Do not click anything else on that page."
        ],
        dos: [
          "Report the email and the link you clicked.",
          "Watch for unusual device behaviour and report it."
        ],
        donts: [
          "Do not revisit the link.",
          "Do not ignore it just because nothing happened."
        ],
        reportChecklist: ["Sender address", "Time you clicked", "What the page looked like"],
        escalate: false,
        playbookId: "phishing"
      },

        out_credentials_entered: {
        type: "outcome",
        classification: "Credentials possibly compromised through phishing",
        severity: "high",
        immediateActions: [
          "Change the affected password immediately, from a trusted device.",
          "Contact the security team immediately."
        ],
        dos: [
          "Change the same password anywhere else you used it.",
          "Check your accounts for activity you do not recognise."
        ],
        donts: [
          "Do not wait to see if anything happens.",
          "Do not enter any more details on the page."
        ],
        reportChecklist: ["Which details you entered", "Time you entered them", "Sender address", "The link or page you saw"],
        escalate: true,
        playbookId: "phishing"
      }
        }
  },

  {
    id: "malware",
    title: "Malware / Suspicious computer activity",
    icon: "🦠",
    description: "Your computer is behaving strangely or you suspect a virus.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "What are you seeing?",
        options: [
          { label: "A ransom message or files I cannot open", next: "out_ransom" },
          { label: "Slowness, pop-ups or unknown programs", next: "q2" }
        ]
      },
      q2: {
        type: "question",
        text: "Did it start after opening an attachment, plugging in a USB drive or installing something?",
        options: [
          { label: "Yes", next: "out_trigger_known" },
          { label: "No, or I am not sure", next: "out_unknown_cause" }
        ]
      },

      out_ransom: {
        type: "outcome",
        classification: "Suspected ransomware",
        severity: "high",
        immediateActions: [
          "Disconnect the device from the network immediately.",
          "Do not shut the device down unless told to.",
          "Contact the security team immediately."
        ],
        dos: [
          "Take a photo of the ransom message.",
          "Note the time you first noticed the problem."
        ],
        donts: [
          "Do not pay or reply to the ransom demand.",
          "Do not plug in any USB drives or external storage."
        ],
        reportChecklist: ["Time you noticed it", "Photo of the message", "What you were doing before", "Files affected"],
        escalate: true,
        playbookId: "malware"
      },

      out_trigger_known: {
        type: "outcome",
        classification: "Likely malware from a known trigger",
        severity: "high",
        immediateActions: [
          "Disconnect from the network (cable or Wi-Fi).",
          "Stop using the device.",
          "Contact the security team immediately."
        ],
        dos: [
          "Note the file name, USB drive or program involved.",
          "Wait for the security team's instructions."
        ],
        donts: [
          "Do not try to clean the device yourself.",
          "Do not copy files off the device."
        ],
        reportChecklist: ["File, USB or program involved", "Time it started", "Symptoms you have seen"],
        escalate: true,
        playbookId: "malware"
      },

      out_unknown_cause: {
        type: "outcome",
        classification: "Suspicious computer activity, cause unknown",
        severity: "medium",
        immediateActions: [
          "Stop sensitive work on the device.",
          "Report it to the security team."
        ],
        dos: [
          "Write down what you have noticed and when it started.",
          "Follow the security team's instructions."
        ],
        donts: [
          "Do not install security tools you found online.",
          "Do not ignore it because the device still works."
        ],
        reportChecklist: ["Symptoms you have seen", "Time it started", "Programs recently installed"],
        escalate: false,
        playbookId: "malware"
      }
    }
  },

  {
    id: "account",
    title: "Unauthorised account access",
    icon: "🔐",
    description: "You think someone else has used your account.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "What made you suspect this?",
        options: [
          { label: "A login alert or password reset email I did not request", next: "out_alert_only" },
          { label: "I shared my password or OTP with someone", next: "out_shared" },
          { label: "I can see activity I do not recognise", next: "out_activity" }
        ]
      },

      out_alert_only: {
        type: "outcome",
        classification: "Possible attempted account access",
        severity: "medium",
        immediateActions: [
          "Change your password from a trusted device.",
          "Make sure multi-factor authentication is on."
        ],
        dos: [
          "Sign out of other sessions if you can.",
          "Report the alert through the approved channel."
        ],
        donts: [
          "Do not click links in the alert email.",
          "Do not ignore it because nothing seems wrong."
        ],
        reportChecklist: ["Time of the alert", "Which account", "What the alert said"],
        escalate: false,
        playbookId: "account"
      },

      out_shared: {
        type: "outcome",
        classification: "Credentials shared with a third party",
        severity: "high",
        immediateActions: [
          "Change your password immediately from a trusted device.",
          "Contact the security team immediately."
        ],
        dos: [
          "Note who you shared it with and how.",
          "Check your account for activity you do not recognise."
        ],
        donts: [
          "Do not wait to see if anything happens.",
          "Do not delete messages that show how it happened."
        ],
        reportChecklist: ["Who you shared it with", "How and when", "What was shared (password or OTP)"],
        escalate: true,
        playbookId: "account"
      },

      out_activity: {
        type: "outcome",
        classification: "Suspected unauthorised access to your account",
        severity: "high",
        immediateActions: [
          "Change your password immediately from a trusted device.",
          "Contact the security team immediately."
        ],
        dos: [
          "Take screenshots of the activity you do not recognise.",
          "Remove any devices or sign-in methods you do not recognise."
        ],
        donts: [
          "Do not undo or delete the suspicious activity yourself.",
          "Do not use the account until the security team says it is safe."
        ],
        reportChecklist: ["Which account", "What activity you saw", "When you noticed it", "Screenshots"],
        escalate: true,
        playbookId: "account"
      }
    }
  },

  {
    id: "lost-device",
    title: "Lost or stolen work device",
    icon: "💻",
    description: "A laptop, phone or other work device has gone missing.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Could the device give access to confidential or customer information, or to work accounts without a password?",
        options: [
          { label: "Yes, or I am not sure", next: "out_lost_sensitive" },
          { label: "No, it is locked and holds nothing sensitive", next: "out_lost_locked" }
        ]
      },

      out_lost_sensitive: {
        type: "outcome",
        classification: "Lost device with possible data exposure",
        severity: "high",
        immediateActions: [
          "Contact the security team immediately.",
          "Change passwords for accounts used on the device, from another device."
        ],
        dos: [
          "Say when and where you last had the device.",
          "List the accounts and files that were on it."
        ],
        donts: [
          "Do not wait to see if it turns up.",
          "Do not try to track or recover it yourself."
        ],
        reportChecklist: ["Device type", "When and where last seen", "Accounts and files on it", "Whether it was locked"],
        escalate: true,
        playbookId: "lost-device"
      },

      out_lost_locked: {
        type: "outcome",
        classification: "Lost device, low data risk",
        severity: "medium",
        immediateActions: [
          "Report the loss through the approved channel.",
          "Change passwords for accounts used on the device."
        ],
        dos: [
          "Say when and where you last had the device.",
          "Follow the security team's instructions, which may include a remote lock or wipe."
        ],
        donts: [
          "Do not delay reporting because the device is locked.",
          "Do not assume nothing was stored on it."
        ],
        reportChecklist: ["Device type", "When and where last seen", "Whether it was locked"],
        escalate: false,
        playbookId: "lost-device"
      }
    }
  }
];
   
