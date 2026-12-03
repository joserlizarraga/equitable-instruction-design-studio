'use strict';
/* New examples and templates adapted from the project synthesis. */
const EXAMPLES = {
  "discussion": {
    "title": "A 15-minute reading discussion",
    "short": "Discussion and participation",
    "label": "A reading discussion",
    "starting": "Students already come with thoughtful notes. I would like them to do more with one another’s interpretations during discussion.",
    "goal": "Students can explain how a classmate helped them see a reading differently.",
    "change": "Share the question before class. Give students time to write, then ask pairs or small groups to compare their ideas. Each group brings back one connection and one question they still want to explore.",
    "access": "Keep the question visible and allow time to prepare. Offer written as well as spoken ways to contribute. Ask students whether the timing and group process helped them take part.",
    "support": "Ask a colleague to read the prompt. Set aside class time for writing and group work. Check with students about useful ways to contribute.",
    "notice": "Look at the groups’ connections and open questions. Ask students: What did a peer help you see? What made it easier or harder to take part?",
    "next": "Choose one reading and draft the question before the next class meeting.",
    "context": "One reading discussion",
    "familiar": "Everyone has prepared a response, but the discussion can still feel like a series of separate contributions.",
    "tryText": "Keep the individual preparation. Then ask students to compare their notes and develop a connection, a difference, or a new question together.",
    "why": "Students have a reason to listen and work with a peer’s thinking. The group can keep a useful disagreement visible.",
    "check": "Leave time to prepare and offer written ways to contribute. Check that the shared response includes different viewpoints and keeps important disagreements visible.",
    "source": "Based on the project’s account of a reading assignment that added a shared response to individual reflections. This page and sample plan are new adaptations of that idea. The project materials describe the design change; they do not establish its effects on student learning. The worked example is a new illustration for this resource; its topic, timing, and scope should be reviewed for your course.",
    "html": "<div style=\"max-width: 850px; font-family: Arial, sans-serif; font-size: 16px; line-height: 1.65; color: #172a3c;\">\n  <h2 style=\"color: #003262;\">Reading together: what can we see differently?</h2>\n  <p><strong>Our question:</strong> [Add a question about this week’s reading.]</p>\n  <p style=\"padding: 14px 18px; border-left: 4px solid #b98a21; background: #fff8e6;\"><strong>Our goal:</strong> Compare your ideas about the reading to develop a new connection or question.</p>\n  <h3>Before we talk</h3>\n  <p>Choose a passage and write a brief interpretation. What do you notice? What question does it raise? Bring your notes to the discussion.</p>\n  <h3>Compare your ideas</h3>\n  <p>In your pair or group, share your interpretations. Find a connection, a difference, or an assumption you now want to reconsider. Include any important disagreement in your shared response.</p>\n  <h3>Bring something back</h3>\n  <p>Prepare a short shared response that includes:</p>\n  <ul>\n    <li>One connection or idea that developed through your conversation.</li>\n    <li>A passage that helps explain your thinking.</li>\n    <li>One question you still want to explore.</li>\n  </ul>\n  <h3>Ways to contribute</h3>\n  <p>[Explain the spoken and written ways to contribute, preparation time, and how students can ask for support.]</p>\n  <h3>When and where</h3>\n  <p>[Add the date, group arrangements, and where to share the response.]</p>\n</div>",
    "result": "Your takeaway: a short discussion activity and instructions you can give students.",
    "beforeUse": [
      "Choose a course reading and share the question before class.",
      "Decide where pairs will record or post their response.",
      "Check that students can contribute through writing as well as speech."
    ],
    "workedHtml": "<div style=\"max-width:850px;font-family:Arial,sans-serif;font-size:16px;line-height:1.65;color:#172a3c\"><h2 style=\"color:#003262\">Compare two readings of one passage</h2>\n<p><strong>Our goal:</strong> Explain how another reader’s idea can help us see a passage differently.</p>\n<h3>Before class</h3><p>Read the assigned text and choose one passage you want to discuss. Bring the passage and a short note about what you think it means.</p>\n<h3>Our question</h3><p>How might someone else interpret the same passage differently from you?</p>\n<h3>Write first · 3 minutes</h3><p>Write two or three sentences explaining your interpretation. Point to something in the passage that supports it.</p>\n<h3>Compare with a partner · 5 minutes</h3><p>Read or share your notes. Ask what your partner notices that you did not. Identify one connection, difference, or question you want to examine together.</p>\n<h3>Develop a shared response · 4 minutes</h3><p>Together, write a brief response with one idea that grew from your conversation, a passage that supports it, and a question you still have. Keep any important disagreement visible.</p>\n<h3>Share and reflect · 3 minutes</h3><p>Place your response in the class’s shared space. Read two other responses. Note one way a classmate helped you see the reading differently.</p>\n<h3>Ways to contribute</h3><p>You can share ideas aloud or in writing. The question is available before class, and there is time to prepare before working with a partner. Let the teaching team know if another way to take part would help.</p>\n</div>"
  },
  "assignment": {
    "title": "An assignment brief with two formats",
    "short": "An assignment",
    "label": "An assignment with a choice of formats",
    "starting": "Students bring different strengths to explaining ideas. I want the assignment to make its expectations clear when students use different formats.",
    "goal": "Students can explain an idea and support it with evidence in either of the available formats.",
    "change": "Set the same expectations for ideas, evidence, explanation, and crediting sources. Offer two formats I can support. Share an example of each and ask for a short draft or outline before the final submission.",
    "access": "Check that both options take a similar amount of work and use tools students can access. Provide accessible examples and arrange help with transcripts or other media alternatives.",
    "support": "Ask a colleague to review the instructions, assessment criteria, and workload. Arrange help with accessible materials before offering a new media format.",
    "notice": "Review a few drafts against the shared criteria. Ask students whether the examples helped and whether either format created unexpected work or access barriers.",
    "next": "Rewrite the assignment’s learning goal and criteria before choosing the final format options.",
    "context": "One assignment",
    "familiar": "An assignment offers several formats, but students may be unsure whether each option is assessed in the same way.",
    "tryText": "Explain what every response needs to show. Then offer two formats with clear expectations, examples, and a chance to practice.",
    "why": "Students can see what ideas, evidence, and explanations matter in either format. They can also see what support is available for each option.",
    "check": "Before offering a format, check that students have the time, tools, examples, and access support to use it.",
    "source": "Based on the project’s account of an assignment with the same expectations for evidence and explanation across several formats. This simplified page and sample plan are new adaptations. Their effects on student learning have not been evaluated. The worked example is a new illustration for this resource; its topic, timing, and scope should be reviewed for your course.",
    "html": "<div style=\"max-width: 850px; font-family: Arial, sans-serif; font-size: 16px; line-height: 1.65; color: #172a3c;\">\n  <h2 style=\"color: #003262;\">One interpretation, a choice of formats</h2>\n  <p><strong>Your task:</strong> [Add the question or material students will interpret.]</p>\n  <p style=\"padding: 14px 18px; border-left: 4px solid #b98a21; background: #fff8e6;\"><strong>Your goal:</strong> Develop an interpretation, support it with evidence, and explain how it connects to a course idea.</p>\n  <h3>What every response needs</h3>\n  <ul>\n    <li>A clear interpretation or claim.</li>\n    <li>Evidence that supports your thinking, with sources credited.</li>\n    <li>An explanation of how the evidence connects to a course idea.</li>\n    <li>A question you still have or a limit to what your evidence can tell us.</li>\n  </ul>\n  <h3>Choose a format</h3>\n  <p>[Name two options. For each, explain the length or scope, show an example, and describe the tools and help available. Keep the amount of work similar.]</p>\n  <h3>Try a draft first</h3>\n  <p>[Say when to share a draft or outline and who will give feedback.]</p>\n  <h3>What feedback will focus on</h3>\n  <p>Feedback will focus on the clarity of your interpretation, your use of evidence, your explanation, and how you credit sources. [Add course-specific criteria and explain any format-specific expectations.]</p>\n  <h3>When, where, and help</h3>\n  <p>[Add dates, submission instructions, accessible media requirements and support, and a way to ask questions.]</p>\n</div>",
    "result": "Your takeaway: a complete assignment brief with two formats and shared assessment criteria.",
    "beforeUse": [
      "Choose the reading or course material students will analyze.",
      "Adjust the scope and deadlines, and share an example of each format.",
      "Arrange accessible materials and help with audio transcripts before offering the options."
    ],
    "workedHtml": "<div style=\"max-width:850px;font-family:Arial,sans-serif;font-size:16px;line-height:1.65;color:#172a3c\"><h2 style=\"color:#003262\">Explain a claim and examine its evidence</h2>\n<p><strong>Your task:</strong> Choose one claim from a course reading. Explain the claim, examine two pieces of evidence, and discuss a question or limitation that remains.</p>\n<h3>Choose one format</h3><ul><li><strong>Written analysis:</strong> 500–600 words.</li><li><strong>Audio analysis:</strong> 4–5 minutes, with a written transcript. A simple voice recording is sufficient; ask the teaching team about transcript and recording support before choosing this option.</li></ul>\n<p>Both options ask you to develop the same analysis. Choose the format that lets you communicate it clearly. The teaching team will share an example of each option.</p>\n<h3>Include these four things</h3><ol><li>Explain the claim in your own words.</li><li>Use two pieces of evidence from the course material and credit their sources.</li><li>Explain how the evidence supports or complicates the claim.</li><li>Discuss one question, alternative interpretation, or limit to what the evidence can tell us.</li></ol>\n<h3>Get feedback before the final version</h3><p>Bring an outline with your claim, two pieces of evidence, and one question to the next class. A peer will use the four criteria below to give feedback. Use that feedback to revise your final response.</p>\n<h3>Shared assessment criteria</h3><ul><li><strong>Clarity:</strong> The claim is explained accurately and clearly.</li><li><strong>Evidence:</strong> Relevant evidence is used and sources are credited.</li><li><strong>Reasoning:</strong> The connection between the evidence and the claim is explained.</li><li><strong>Reflection:</strong> A question, alternative interpretation, or limitation is examined.</li></ul>\n<h3>Submission and support</h3><p>Check the course assignment for the final deadline and submission link. Ask the teaching team about tools, accessible materials, or format questions while you are preparing your outline.</p>\n</div>"
  },
  "week": {
    "title": "A weekly page students can follow",
    "short": "A week in bCourses",
    "label": "One weekly course page",
    "starting": "The materials are useful, but students have asked where to find the next task. I want to make one week easier to follow.",
    "goal": "Students can find what to do, when it is due, where to submit it, and how to ask for help.",
    "change": "Gather one week’s instructions on a page with clear headings: Before class, During class, After class, and Questions. Link to the actual course materials and say what students should do with them.",
    "access": "Use headings and descriptive links. Check documents and media with campus support. Consider how students who miss class or need more time can find the same information.",
    "support": "Ask a colleague to find the next task using the page. Contact campus support about any inaccessible readings or videos. Set aside time to keep the page up to date.",
    "notice": "Ask students whether they could find what to do, where to submit, and how to ask for help. Keep a note of any step that still required clarification.",
    "next": "Choose one upcoming week, gather its materials, and test the draft page before class.",
    "context": "One week in bCourses",
    "familiar": "Readings, slides, due dates, and instructions live in several places. Students have to piece together what comes next.",
    "tryText": "Create one page that explains the week’s purpose, preparation, activities, deadlines, and route to help. Try it for one week before changing other parts of the site.",
    "why": "Clear headings and links can help students follow the work. Choose the amount of detail that fits your course.",
    "check": "Ask someone to follow the page. Notice unclear links, materials that are hard to use, and information available only during class.",
    "source": "Based on project conversations about how instructors organize bCourses for different types of courses. This weekly page and sample plan are new adaptations. They have not been evaluated for effects on student learning, and using the template still requires a review of your materials for accessibility. The worked example is a new illustration for this resource; its topic, timing, and scope should be reviewed for your course.",
    "html": "<div style=\"max-width: 850px; font-family: Arial, sans-serif; font-size: 16px; line-height: 1.65; color: #172a3c;\">\n  <h2 style=\"color: #003262;\">Week [number]: [topic]</h2>\n  <p style=\"padding: 14px 18px; border-left: 4px solid #b98a21; background: #fff8e6;\"><strong>This week:</strong> [Explain what students will understand or be able to do, and why it matters.]</p>\n  <h3>Before class</h3>\n  <ul>\n    <li>Read [add a descriptive link to the reading].</li>\n    <li>Choose one passage and write a question you would like to discuss.</li>\n    <li>[Add any preparation deadline and where to bring or submit the work.]</li>\n  </ul>\n  <h3>During class</h3>\n  <p>We will compare questions and work with examples. [Add the class time, location, participation options, and how to find materials if a student cannot attend.]</p>\n  <h3>After class</h3>\n  <p>[Explain the follow-up task, due date, submission location, and how it connects to the week’s purpose.]</p>\n  <h3>Questions or help?</h3>\n  <p>[Add a clear way to ask about the work, report an access barrier, and find office hours or other support.]</p>\n</div>",
    "result": "Your takeaway: a complete weekly page you can adapt and copy into bCourses.",
    "beforeUse": [
      "Add links to your actual reading, assignment, and course help page.",
      "Replace the sample topic, schedule, and submission instructions.",
      "Check the linked documents and media as well as the page itself for access barriers."
    ],
    "workedHtml": "<div style=\"max-width:850px;font-family:Arial,sans-serif;font-size:16px;line-height:1.65;color:#172a3c\"><h2 style=\"color:#003262\">This week: reading a claim closely</h2>\n<p><strong>This week’s goal:</strong> Explain a claim, identify the evidence behind it, and compare your interpretation with a classmate’s.</p>\n<h3>Before class</h3><ul><li>Read the assigned text in this week’s module.</li><li>Choose one claim and mark two passages that help explain it.</li><li>Write a question you would like to discuss. Bring the reading and your notes.</li></ul>\n<h3>During class</h3><p>We will begin with time to write, compare interpretations with a partner, and develop a shared response. You can contribute through speech or writing.</p>\n<h3>After class</h3><p>Write about 150 words explaining how your interpretation developed. Use a passage from the reading and one idea from the class conversation. Submit it to this week’s reflection assignment before the next class meeting.</p>\n<h3>If you cannot attend</h3><p>Contact the teaching team about another way to take part in the comparison and reflection. The reading, preparation question, and follow-up task are all listed here.</p>\n<h3>Questions or help</h3><p>Use the course’s question space or office hours to ask about the work. Contact the teaching team directly if a reading, recording, or activity is difficult to access.</p>\n</div>"
  }
};
for(const id of ['discussion','assignment','week']) {
  EXAMPLES[id].html = EID_TEMPLATES.activity(id,EXAMPLES[id].html);
  EXAMPLES[id].workedHtml = EID_TEMPLATES.activity(id,EXAMPLES[id].workedHtml);
}
EXAMPLES.home = {
  title:'A welcoming course landing page',short:'A course home page',label:'A clear starting point in bCourses',
  starting:'I want students to know where to begin when they first open the course.',
  goal:'Students can find the first task, understand how the course is organized, and ask for help.',
  change:'Create a course home page with a welcome, first steps, learning goals, an expandable module map, and a clear route to support. Link to the actual course materials.',
  access:'Keep first steps visible, use descriptive links and headings, and test the page with a keyboard and on a phone. Review any documents or media linked from the page.',
  support:'Ask a colleague to follow the first steps as a student. Consult campus support about access barriers and bCourses setup.',
  notice:'Ask students to find the next task and explain where they would ask a question. Note any point where they need extra direction.',
  next:'Fill in the landing page template and test an unpublished version in bCourses Student View before the course opens.',
  context:'My course home page',
  tryText:'Give students one welcoming place to begin. Use the form to add your course details, preview the page, and copy the HTML into bCourses.',
  why:'A course home page can make the first task, course structure, and route to help easier to find. Keep the amount of detail useful for your students.',
  beforeUse:['Replace the sample content with your own course details.','Add the actual links to your syllabus and course modules.','Check the page in bCourses Student View, including keyboard navigation and linked materials.'],
  result:'Your takeaway: a Berkeley-styled course home page you can fill in, preview, and copy into bCourses.',
  source:'The worked example adapts the EIbD Faculty Fellows workshop landing page supplied by José R. Lizárraga. It keeps the welcome, design goals, four themes, and route to support while simplifying the layout. Descriptions of module work are new illustrative wording. It does not reproduce private course links, staff photos, or contact details. This is an editable page design, not a full course import or an evaluated intervention.',
  html:EID_TEMPLATES.home(),workedHtml:EID_TEMPLATES.home(EID_TEMPLATES.homeExample)
};
const OWN_HINTS = {
  "starting": "I like the questions students raise. I want to find a way to bring more of those questions into our next activity.",
  "goal": "Students can use evidence to explain a question or interpretation they want the class to consider.",
  "change": "I will try one short activity with time to prepare, a clear purpose, and a way for students to share their ideas.",
  "access": "I will ask how students can prepare and contribute, and adjust anything that depends on fast speech, paid tools, or inaccessible materials.",
  "support": "I need a colleague to read my instructions and time to revise the materials. I can ask the Center for Teaching and Learning or campus accessibility staff for help.",
  "notice": "I will look at a small piece of student work and ask what helped, what was unclear, and what we should change next time.",
  "next": "I will choose one upcoming activity and write a first version of the instructions this week."
};

