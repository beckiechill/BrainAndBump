const SITE = {
  // ---------- The 3 stages (= the 3 key messages) ----------
  stages: [
    {
      id: "pregnancy",
      label: "Pregnancy",
      question: "Is my brain shrinking? Am I getting “dumb”?",
      answer: "No. Your brain is changing shape to get ready for your baby. Changing is not the same as getting worse.",
      points: [
        "During pregnancy, the outer layer of the brain (the “grey matter”) gets a little smaller: about 5% by the end of pregnancy.",
        "This happens across almost the whole brain, especially in areas that help us think about ourselves, understand other people and plan ahead.",
        "The cause is pregnancy hormones. When pregnancy hormones go up, grey matter goes down. Partners who did not carry the baby did not show this change.",
        "A smaller size does not mean you lose intelligence. Scientists see it as the brain reorganising itself for a new phase of life."
      ],
      // Where this stage sits on the "U" curve (set in main.js): "down", "bottom" or "up"
      curve: "down",
      video: { type: "file", src: "videos/clip1-pregnancy.mp4" },
      thumbnail: "images/thumb-clip1.jpg",
      source: "Servin-Barthet et al., 2025"
    },
    {
      id: "birth",
      label: "Birth",
      question: "Why can I feel so emotional around birth?",
      answer: "Your hormones change very fast around birth, and they also act on your brain and mood. Feeling down has a body side to it. It is not weakness.",
      points: [
        "After birth, pregnancy hormones drop very quickly. It is one of the biggest hormone changes in a woman's life.",
        "Your body turns the hormone progesterone into other substances (“neurosteroids”) that act on the brain and help regulate mood and stress.",
        "A study of 136 women who were not depressed during pregnancy found that, late in pregnancy, this process worked a bit differently in the women who later got postpartum depression.",
        "So postpartum depression has a biological side. It is not your fault and does not make you a bad mother. Scientists hope this will one day lead to a blood test that spots the risk early."
      ],
      curve: "bottom",
      video: { type: "file", src: "videos/clip2-birth.mp4" },
      thumbnail: "images/thumb-clip2.jpg",
      source: "Osborne et al., 2025"
    },
    {
      id: "postpartum",
      label: "After birth",
      question: "Does my brain go back to normal?",
      answer: "Your brain grows again for months after birth. It doesn't go back exactly to how it was before. It adapts to being a mom.",
      points: [
        "After birth the grey matter grows again. By 6 months a lot of it has come back, but not all of it: the brain doesn't return exactly to how it was before pregnancy.",
        "Another study scanned mothers six times in the first six months. Their brains kept growing the whole time, fastest in the first weeks.",
        "The growth happened in brain areas that respond to hormones, including oxytocin, the “bonding hormone”.",
        "In the Spanish study, mothers whose grey matter grew back more felt less irritated with their baby. How well the mother felt herself played a big part in this.",
        "Some areas, for example for emotions and memory, were still a little smaller at 6 months. Researchers see this as the brain adapting to being a mom, not as damage."
      ],
      curve: "up",
      video: { type: "file", src: "videos/clip3-after-birth.mp4" },
      thumbnail: "images/thumb-clip3.jpg",
      source: "Servin-Barthet et al., 2025 · Losse et al., 2026"
    }
  ],

  // ---------- "If you remember only 3 things" ----------
  takeaways: [
    { title: "Changing ≠ getting dumb", text: "Your brain changes during pregnancy because of hormones. It's normal and it helps you get ready for your baby." },
    { title: "Your mood has a body side", text: "Big hormone changes around birth affect the brain. Feeling low for a long time is not your fault, so ask for help." },
    { title: "Your brain grows again and adapts", text: "In the months after birth your brain grows again. It doesn't go back exactly to how it was: it adapts to being a mom." }
  ],

  // ---------- Sources ----------
  sources: [
    {
      short: "Pregnancy",
      text: "Servin-Barthet, C., Martínez-García, M., Paternina-Die, M., et al. (2025). Pregnancy entails a U-shaped trajectory in human brain structure linked to hormones and maternal attachment. Nature Communications, 16(1), 730.",
      url: "https://doi.org/10.1038/s41467-025-55830-0"
    },
    {
      short: "After birth",
      text: "Losse, E. M., Daneshnia, N., Dukart, J., Nehls, S., & Chechko, N. (2026). Maternal brain alterations based on neurotransmitter and hormone receptor distributions over six months postpartum. Translational Psychiatry, 16(1), 280.",
      url: "https://doi.org/10.1038/s41398-026-04104-4"
    },
    {
      short: "Birth & mood",
      text: "Osborne, L. M., Etyemez, S., Pinna, G., et al. (2025). Neuroactive steroid biosynthesis during pregnancy predicts future postpartum depression: A role for the 3α and/or 3β-HSD neurosteroidogenic enzymes? Neuropsychopharmacology, 50(6), 904–912.",
      url: "https://doi.org/10.1038/s41386-025-02052-z"
    }
  ]
};
