'use strict';
// Illustrative situations, not participant quotations. Activity tuples hold the title,
// directions for students, and a private suggestion for the instructor. Course arcs
// hold an inquiry question, practice, feedback, application, and a first step.
const EID_SITUATIONS = [
    {
      id:'reading',topic:'Reading in a large class',course:'Reading, interpretation, and evidence',
      strength:'Students bring notes, questions, and different ways of interpreting a passage. I want to make those preparations useful in class.',
      access:'Bring notes in a form you can use. You can exchange written comments or talk with a partner. Take a moment to think before sharing.',
      question:'How can we use the reading in a large class without adding weekly posts to grade?',
      ask:'What would you like students to do with the reading?',
      aims:[
        {
          label:'Build on a classmate’s interpretation',
          goal:'Students can explain how a classmate’s interpretation changed or complicated their own, using a passage as evidence.',
          evidence:'I will look for a student naming a classmate’s idea and pointing to a detail in the passage that looks different as a result.',
          discussion:['Two readings of one passage','Bring one marked passage. Write your interpretation for three minutes. Take five minutes to compare notes with a partner, aloud or in writing. Spend four minutes drafting a shared question. In the last three, finish “My partner helped me notice…” or “We still disagree about…”','Listen to a few pairs or read a sample of their questions. Can you trace how one person’s idea shaped the other’s? No weekly submission is needed.'],
          assignment:['Revisit a reading note','Keep your original note. In your next scheduled response, replace one paragraph with a comparison of your reading and a peer’s. Quote the passage, credit the other interpretation, and explain what you now see differently. You may use a shared class example.','Look for a specific change, question or disagreement linked to the passage. Use the existing response so there is nothing extra to grade.'],
          arc:['How does reading together change what we see?','Mark a passage and bring one possible interpretation. You can share a note or speak with a partner.','Compare interpretations in pairs. Exchange one question about a detail your partner noticed, then revisit your note.','Revisit your original note in the final analysis. Show where another reader challenged or extended your thinking and why.','Bring one passage and an initial reading. We will use them in class. There is no separate post.']
        },
        {
          label:'Test an author’s claim against the evidence',
          goal:'Students can use two passages to explain what an author’s claim accounts for and where it falls short.',
          evidence:'I will look for a claim that becomes more precise when the student brings in a second passage. What can the evidence support, and what remains open?',
          discussion:['Where does the claim hold up?','Mark a claim before class. In pairs, find one passage that supports it and one that complicates it. Trade notes or talk it through, then write a more precise version of the claim.','Invite two pairs to share a revision. What changed in the claim because of the second passage? Leave the notes with the pairs.'],
          assignment:['A claim worth revising','Use a paragraph of the next scheduled assignment to state a claim from the reading, cite two passages and explain one limit. Bring a rough version to class for peer feedback.','Look in the existing assignment for a connection between the limit and the evidence. No separate reading log is needed.'],
          arc:['What makes a claim convincing?','Bring a claim and point to the passage that supports it.','Swap claims with a peer. Give each other a counterexample or a question, in writing or aloud. Revise your claim.','Use a new reading in the final analysis to show where the revised claim holds and where it needs qualification.','Mark one claim in the first reading. Bring the text or an accessible copy to class.']
        }
      ]
    },
    {
      id:'formats',topic:'Choices in assessment',course:'Making arguments across media',
      strength:'Students draw on different experiences with writing, sound, and storytelling. I want their reasoning to be recognizable across formats.',
      access:'Use the written examples or the recordings with transcripts. Ask the teaching team about alternatives to recording and support with transcripts.',
      question:'Students can choose writing or audio. How can I make clear what counts as strong work in either format?',
      ask:'What matters most across both formats?',
      aims:[
        {
          label:'Explain how evidence supports an idea',
          goal:'Students can connect two pieces of evidence to a claim and explain one limit, in writing or audio.',
          evidence:'I will look for the moment a student explains how a detail supports a claim. Can I recognize the same reasoning when I read a paragraph or listen to a recording?',
          discussion:['Hear the reasoning in both versions','Read a short paragraph and listen to an audio response or read its transcript. With a partner, point to one place in each where the author explains why the evidence matters. Agree on one criterion for both.','Check that the criterion describes reasoning someone can find in both versions.'],
          assignment:['One argument, two formats','Make a claim in a short written or recorded response. Credit two sources, explain what each contributes and name one limitation. Share an outline before revising. Ask the teaching team about transcript support.','Apply the same criteria to each format. Look for a clear claim, relevant evidence, explicit reasoning and a limit.'],
          arc:['How do we build a convincing argument?','Examine a written example and a recording with a transcript. Identify the reasoning both share.','Draft a claim and select two sources. Ask a peer to identify where the connection is clear and where it needs more explanation.','Revise in your chosen format. Identify a limit to your argument and explain one change you made after feedback.','Open the two examples. Mark the moment when the evidence starts to make sense to you.']
        },
        {
          label:'Make an idea meaningful for a particular audience',
          goal:'Students can adapt an explanation for a chosen audience and justify two decisions they made for that audience.',
          evidence:'I will look for two decisions about language, examples, or form that the student can connect to the intended audience.',
          discussion:['Who is this for?','Compare a written explanation and an audio example with its transcript. In pairs, identify who each seems to address. Point to the words or examples that helped you decide.','Ask for one audience, one design choice and a reason the two fit together.'],
          assignment:['Explain it to someone beyond the class','Choose a community or professional audience. Explain one course idea in a short text or recording. Include a note naming two choices you made for that audience and why.','Arrange support for transcripts. In both formats, can you connect each choice to something the audience might know or need?'],
          arc:['How do ideas travel beyond the classroom?','Compare two versions of an idea and infer the intended audience for each.','Choose your audience. Test a short excerpt with a classmate, inviting a written or spoken response about what came through.','Revise the explanation in your chosen format. Describe two choices you made for the audience, including one informed by feedback.','Bring an example of a course idea being explained outside a classroom. We will also have examples available.']
        }
      ]
    },
    {
      id:'peers',topic:'Thinking together',course:'Collaborative inquiry in education',
      question:'My students bring thoughtful ideas. How can we help those ideas travel beyond the person who shared them?',
      strength:'Students know different settings and ask different questions. I want to keep that range of interpretations visible when we work together.',
      access:'Share an observation aloud, in a note, or in a diagram with a text description. Ask permission before attributing a personal account. You can use one of the class cases.',
      ask:'What might students do with a peer’s idea?',
      aims:[
        {
          label:'Connect two perspectives without losing a disagreement',
          goal:'Students can relate two interpretations of a case and explain why a point of disagreement matters.',
          evidence:'I will look for an account that keeps two perspectives in view. What does the group understand differently because someone disagreed?',
          discussion:['Keep the disagreement','Take a minute to note what stood out in the case. Compare accounts with a partner. Write one sentence you can both support and one question you would answer differently. Name a detail that explains the difference.','Look for a difference that sharpens the group’s question. Whose account informed the shared sentence?'],
          assignment:['An account in two voices','Pair two accounts of the same event. Explain where they converge, locate a consequential difference, and describe how it changes the advice you would give. Credit both accounts.','Look for a recommendation shaped by both accounts. Check whether the writer made room for uncertainty.'],
          arc:['How can different accounts change our understanding of a shared event?','Interpret a classroom scene independently. Identify a detail that informed your reading.','Exchange interpretations. Ask a partner what your account makes visible and what it leaves open. Add a note in response.','Return to the scene. Write a joint account that preserves an important disagreement and explains its consequences.','Read the opening case. Bring one observation and one question.']
        },
        {
          label:'Reconsider an assumption by comparing settings',
          goal:'Students can compare two settings and explain how a difference in context changes a claim about learning.',
          evidence:'I will ask which detail about a second setting made a student reconsider a claim they made about the first.',
          discussion:['Does the idea travel?','Choose one routine from each of two educational settings. Compare who participates, how, and under what conditions. Together, identify a claim that needs qualification in the second setting.','Listen for contextual detail that changes the claim. Ask what information the pair would still need.'],
          assignment:['A comparison that changes the claim','Describe a learning opportunity in two settings. Use one course concept to compare them. Exchange drafts with a partner and revise one claim that depended on an assumption about place.','Compare the initial and revised claims. Which feature of the second context prompted the change?'],
          arc:['How do local conditions shape opportunities to learn?','Describe a routine in a familiar setting or in one of the sample cases.','Compare it with a partner’s case. Ask how authority, language, or resources shape each routine. Exchange one challenge to your analysis.','Develop a comparative account. Explain which conclusions hold across the two settings and which need to change.','Choose a sample setting or a setting you know. Leave out identifying details.']
        }
      ]
    },
    {
      id:'sequence',topic:'Connections across weeks',course:'Inquiry from question to project',
      question:'How can students see what this week’s work contributes to a larger project?',
      strength:'Students already make connections across readings, class conversations, and their projects. I want our weekly pages to make it easier to revisit those connections.',
      access:'Use the weekly overview to find the materials and deadlines in one place. You can respond in a note or talk through your connection with a partner. If you miss a meeting, use the shared example.',
      ask:'What would help students see how their work fits together?',
      aims:[
        {
          label:'Explain how a weekly task moves a project forward',
          goal:'Students can trace a decision in their project to a specific weekly task and explain what they used from it.',
          evidence:'I will look for a student pointing to earlier work and explaining how it informed a particular project decision.',
          discussion:['Find the link','Open a recent task and your project outline. Mark where an idea from that task might belong. Compare your decision with a classmate’s and add a sentence explaining the connection.','Ask a few students to show where a weekly task changed a project decision. Notice any tasks that nobody could connect.'],
          assignment:['A project trail','Annotate two parts of your project with the earlier work you drew on. Explain what you kept, what you changed, and why. Include a question for your reviewer.','Check whether the annotations explain decisions, and which parts of the project need a clearer connection to weekly work.'],
          arc:['How does a first question become a sustained inquiry?','Choose a question from the opening activity. Connect it to one possible project decision.','Share a short project outline. Ask a peer which weekly task would advance it. Test that suggestion and record what happened.','Present your project with a short commentary tracing two choices to earlier work and feedback.','Open the project overview. Identify one question the first weekly task could help you pursue.']
        },
        {
          label:'Make a plan for rejoining the work after time away',
          goal:'Students can identify the next essential step, explain why it matters, and locate the support they need to take it.',
          evidence:'I will ask students to locate their next task, explain its purpose, and show where they would ask for help. Where does the course page leave them guessing?',
          discussion:['Read the course as a newcomer','Imagine you missed the last class. Use the weekly page to find the purpose, the next task and a way to ask a question. Compare the routes you took. Mark one link or instruction you would clarify.','Notice where routes diverge or depend on information given only in class. Change one label and test it again.'],
          assignment:['My next step','Locate one upcoming milestone. Write a short plan naming its purpose, the first task, where the materials are, and how to ask for help. Flag any missing information. You do not need to explain an absence.','Check whether the weekly page provides everything needed for the plan. Ask which information was hardest to locate.'],
          arc:['How can we keep track of an inquiry as it changes?','Use the first module to find the purpose, materials and next step. Note a question about the project.','Ask a peer to follow your proposed path through the next module. Revise your plan in response to one question.','Show how you returned to earlier work to complete the project. Identify one useful resource or support.','Find the shared overview and the next milestone. Bring a question about the route between them.']
        }
      ]
    },
    {
      id:'participation',topic:'Participation and listening',course:'Dialogue, listening, and interpretation',
      question:'What counts as participation when some of our most consequential thinking happens outside whole-class talk?',
      strength:'Students listen, translate, sketch, annotate, notice patterns, and ask questions at different moments. I want these contributions to shape where we go next.',
      access:'Contribute by speaking, sharing a note, or adding an annotated sketch with a description. You can think in a language you choose and decide what you want to share with the group.',
      ask:'Which contribution would you like the class to take up?',
      aims:[
        {
          label:'Use attentive listening to move a conversation forward',
          goal:'Students can represent a peer’s idea fairly and use it to raise a question the group has yet to explore.',
          evidence:'I will trace a question back to another person’s idea. Does the question take that idea seriously and open up a new line of inquiry?',
          discussion:['Listen for an opening','Choose a listener or speaker role for the first round. Listeners record an idea and an unanswered question. Check your reading with the speaker or a shared note. Begin the second round with a listener’s question. Switch roles.','Trace a question from a listener’s notes into the next exchange. Ask whose contribution affected the group’s direction.'],
          assignment:['A listening note','Choose a contribution from the shared discussion record. Paraphrase it, check it against the original, and pose a question that extends it. Explain why you want the class to take up that question.','Check for a fair account of the contribution and a question that depends on it. Invite feedback about the available ways to participate.'],
          arc:['How does careful listening shape collective inquiry?','Practice paraphrasing an idea from a shared account. Compare your reading with another interpretation.','Rotate listener and speaker roles. Ask a peer what you captured or missed. Revise a question in response.','Facilitate an exchange using contributions from different modes. Explain what became possible because of one listener’s idea.','Read or listen to the opening account. Bring a detail you want the group to hear.']
        },
        {
          label:'Let written or visual contributions shape the next activity',
          goal:'Students can synthesize contributions in different forms and use them to propose a direction for the next class.',
          evidence:'I will look for a proposed activity that depends on more than one form of contribution. Whose thinking affected the decision?',
          discussion:['Build the next prompt','Share an observation in a note, a described sketch, or a spoken contribution. In small groups, connect two contributions in different forms. Turn that connection into a question for the next meeting.','Look for questions that depend on ideas from more than one form. Use a question in the next class and acknowledge its origins.'],
          assignment:['A class agenda with reasons','Use two contributions from our shared collection to propose a short activity for next time. Credit the contributors as they prefer. Explain which ideas informed the activity and whose perspectives may still be missing.','Check how the proposed activity uses each contribution. Ask the class which proposal to try and why.'],
          arc:['Who gets to shape the questions we ask?','Add one observation in a form you choose. Notice how its form changes what you can express.','Compare a written and a visual or spoken idea. Ask the contributors whether your proposed connection reflects their intent.','Design a closing activity grounded in contributions from the group. Document whose ideas shaped the activity and what changed.','Choose one way to share an observation. Read the options for contributing and crediting others.']
        }
      ]
    },
    {
      id:'practice',topic:'Learning beyond the classroom',course:'Connecting education research and practice',
      question:'How might students use a course idea in a community or professional setting that matters to them?',
      strength:'Students bring experience from families, communities, work, and other courses. I want them to decide which settings and commitments they want to draw on.',
      access:'Choose a public example, a course case, or a setting you know. No workplace access or personal disclosure is needed. Leave out names and identifying details.',
      ask:'What would you like students to try in a setting they care about?',
      aims:[
        {
          label:'Use a course idea to propose a decision',
          goal:'Students can use a course concept and contextual evidence to recommend an action and explain a tradeoff.',
          evidence:'I will look for a connection between a local detail, a course concept, and a proposed decision. Can the student name who might experience a tradeoff?',
          discussion:['A decision with consequences','Read the case. Identify one decision a practitioner faces. Propose an action using a course idea, then ask a partner who might experience its consequences differently. Revise your advice.','Listen for a recommendation grounded in a local detail and a course idea. What changed when another perspective entered?'],
          assignment:['A recommendation for a real audience','Write or record a short recommendation for a community or professional audience. Explain the decision, apply one concept, cite evidence from the setting, and acknowledge a tradeoff. Include one question for the audience.','Check how the recommendation fits the setting. Ask what the writer would want to learn from the people affected.'],
          arc:['How can research inform a decision without erasing local knowledge?','Identify a decision in the opening case and explain who is affected.','Test two recommendations against a course concept. Invite a peer to challenge one assumption and revise your reasoning.','Present a recommendation for a chosen audience. Name a tradeoff and explain how you would seek feedback from the people involved.','Choose a case from the course materials or a public example. Bring one decision you want to examine.']
        },
        {
          label:'Identify what a theory helps us see and what it misses',
          goal:'Students can explain what a theory illuminates in a specific setting and identify a perspective it leaves out.',
          evidence:'I will look for a detail that challenges the first interpretation and a question that invites a perspective the theory leaves out.',
          discussion:['A second reading of the case','Use a theory to interpret a short scene. Then read the scene from another participant’s position. Compare what each interpretation explains and identify a question for further inquiry.','Look for a concrete detail that unsettles the first account. Ask which perspective would help interpret it.'],
          assignment:['A concept in context','Apply one theory to a practice you have observed or to a public case. Cite a detail the theory explains and another that challenges it. Identify a perspective you would seek before drawing conclusions.','Check whether the counterexample changes the analysis. Ask how the student would learn from the people whose perspectives are missing.'],
          arc:['What changes when we bring a theory into a particular place?','Use a course idea to interpret the shared case. Name one assumption in your reading.','Work with a different account of the setting. Compare interpretations with a peer and revise your initial claim.','Develop a case analysis showing the value and limits of the theory. Propose one question to take back to the setting.','Read the shared case. Mark a detail that a course idea helps you understand.']
        }
      ]
    }
];
