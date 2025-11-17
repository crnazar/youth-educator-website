import React, { useEffect } from 'react';
import { Card, Section } from '../components/Card';
import { GlossaryTooltip } from '../components/GlossaryTooltip';
import { InteractiveScenario } from '../components/InteractiveScenario';
import { ReflectionPrompt } from '../components/ReflectionPrompt';
import { DownloadResource } from '../components/DownloadResource';
import { useProgress } from '../context/ProgressContext';
import { Award, BookOpen, Lightbulb, Users, Video } from 'lucide-react';
import { motion } from 'framer-motion';

export const YouthEducators: React.FC = () => {
  const { markTabVisited, markTabCompleted } = useProgress();

  useEffect(() => {
    markTabVisited('youth-educators');
  }, [markTabVisited]);

  const imaginaryScenario = {
    id: 'youth-idea-response',
    title: 'Scenario: Youth Proposes Unconventional Project',
    description:
      'During your engineering unit, a student suggests designing a light-up jacket for safety when walking home in the dark—inspired by their own experiences in the neighborhood. How do you respond?',
    options: [
      {
        text: 'Redirect them to the planned project (e.g., "Let\'s focus on the assigned bridge-building activity").',
        feedback:
          'This response dismisses youth-generated ideas and reinforces that learning must follow predetermined paths. It misses an opportunity to center student expertise and community knowledge.',
        isRecommended: false,
      },
      {
        text: 'Acknowledge the idea and support them in developing it, helping them connect to engineering design principles.',
        feedback:
          'Excellent! This embraces youth as knowledge producers and allows engineering to emerge from their lived experiences. This is how Faith\'s Fancy Hat project began—youth identifying authentic community needs.',
        isRecommended: true,
      },
      {
        text: 'Suggest they work on it as an "extra credit" project after finishing the required assignment.',
        feedback:
          'While this doesn\'t dismiss the idea entirely, it positions youth knowledge as supplementary rather than central. It maintains the hierarchy where teacher-planned activities are "real" work.',
        isRecommended: false,
      },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Youth as Teacher Educators
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            This section explores Dr. Christina Restrepo Nazar's 2018
            dissertation research, which revealed how youth from marginalized
            communities can serve as powerful teacher educators when their
            knowledge is honored and amplified.
          </p>
        </div>

        <Section title="Award-Winning Research" icon={<Award />}>
          <Card className="bg-gradient-to-br from-accent-50 to-yellow-50 border-2 border-accent-300">
            <div className="flex items-start gap-4">
              <Award className="w-12 h-12 text-accent-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Youth as Teacher Educators: A Social Design Experiment
                  Exploring the Educative Potential of Youth-Generated
                  Multimodal Science Case Studies
                </h3>
                <p className="text-gray-700 mb-3">
                  Christina Restrepo Nazar, Michigan State University, 2018
                </p>
                <div className="bg-accent-100 border-l-4 border-accent-600 p-3 rounded">
                  <p className="font-semibold text-accent-900">
                    🏆 2020 AACTE Outstanding Dissertation Award
                  </p>
                  <p className="text-sm text-gray-700 mt-1">
                    Awarded by the American Association of Colleges for Teacher
                    Education
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </Section>

        <Section title="Research Overview" icon={<BookOpen />}>
          <Card>
            <p className="text-gray-700 mb-4">
              Nazar's research investigated a critical question:{' '}
              <strong>
                Can youth from marginalized communities become teacher educators
                by creating teaching resources that transform how preservice
                teachers think about teaching science?
              </strong>
            </p>

            <div className="bg-primary-50 p-4 rounded-lg mb-4">
              <p className="font-semibold text-primary-900 mb-2">
                Research Context:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  • <strong>Location:</strong> Great Lakes City Community
                  Center, a community-based after-school program
                </li>
                <li>
                  • <strong>Youth Participants:</strong> Middle school students
                  from marginalized communities who had participated in
                  engineering design projects (2013-2018)
                </li>
                <li>
                  • <strong>Teacher Participants:</strong> 17 elementary
                  preservice teachers (PSTs) in a science methods course (Fall
                  2017)
                </li>
                <li>
                  • <strong>Methodology:</strong>{' '}
                  <GlossaryTooltip term="Social Design Experiment">
                    Social Design Experiment
                  </GlossaryTooltip>{' '}
                  with three interconnected studies
                </li>
              </ul>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <motion.div
                className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-lg shadow"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  Study 1
                </div>
                <div className="font-semibold text-blue-900 mb-2">
                  Youth Counternarratives
                </div>
                <p className="text-sm text-gray-700">
                  Analyzed how science education marginalizes youth experiences
                  and explored youth perspectives on the "culture of power"
                </p>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-lg shadow"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  Study 2
                </div>
                <div className="font-semibold text-purple-900 mb-2">
                  Developing Teaching Imaginaries
                </div>
                <p className="text-sm text-gray-700">
                  Tracked how PSTs' visions of teaching evolved through
                  engagement with youth-created multimodal cases
                </p>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-lg shadow"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl font-bold text-green-600 mb-2">
                  Study 3
                </div>
                <div className="font-semibold text-green-900 mb-2">
                  Enactments in Practice
                </div>
                <p className="text-sm text-gray-700">
                  Examined how three PSTs enacted equity-oriented practices in a
                  six-week engineering unit at Liberty Spanish Immersion School
                </p>
              </motion.div>
            </div>
          </Card>
        </Section>

        <Section title="Study 1: Youth Counternarratives" icon={<Users />}>
          <Card>
            <p className="text-gray-700 mb-4">
              The first study revealed how science education can perpetuate what
              youth described as a <strong>"culture of power"</strong>—where
              certain languages, behaviors, and ways of knowing are privileged
              while others are marginalized.
            </p>

            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
              <p className="font-semibold text-red-900 mb-2">
                Key Finding: The Culture of Power in Science
              </p>
              <p className="text-gray-700 text-sm mb-3">
                Youth identified how traditional science education requires them
                to:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  • Suppress their home languages and adopt "academic English"
                </li>
                <li>
                  • Sit quietly and follow strict behavioral norms that don't
                  reflect their cultural communication styles
                </li>
                <li>
                  • Separate science from their lived experiences and community
                  knowledge
                </li>
                <li>
                  • Accept that "real science" only happens in labs with
                  expensive equipment
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-primary-100 to-blue-100 p-5 rounded-lg mb-4">
              <p className="font-semibold text-primary-900 mb-2 text-lg">
                Youth Counternarratives Challenged These Norms:
              </p>
              <div className="space-y-3">
                <div className="bg-white p-3 rounded shadow-sm">
                  <p className="font-medium text-gray-800 mb-1">
                    On Language & Communication:
                  </p>
                  <p className="text-sm text-gray-600 italic">
                    "We use different languages to solve problems—that's smart,
                    not deficient. We can code-switch and use our home languages
                    to think through engineering challenges."
                  </p>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                  <p className="font-medium text-gray-800 mb-1">
                    On Community Knowledge:
                  </p>
                  <p className="text-sm text-gray-600 italic">
                    "Our families and communities hold scientific knowledge.
                    When we design solar-paneled hats, we're building on what we
                    know from our neighborhoods and experiences."
                  </p>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                  <p className="font-medium text-gray-800 mb-1">
                    On Who Belongs in STEM:
                  </p>
                  <p className="text-sm text-gray-600 italic">
                    "We don't need to become different people to do science. We
                    already bring valuable ways of thinking and problem-solving."
                  </p>
                </div>
              </div>
            </div>

            <ReflectionPrompt
              id="culture-of-power-reflection"
              prompt="Think about your own science education experiences or what you've observed in field placements. Where do you see the 'culture of power' operating? What student voices might be marginalized by traditional science teaching norms?"
            />
          </Card>
        </Section>

        <Section
          title="Study 2: Developing Teaching Imaginaries"
          icon={<Lightbulb />}
        >
          <Card>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Teaching Imaginaries">
                Teaching imaginaries
              </GlossaryTooltip>{' '}
              are the visions preservice teachers develop about what teaching
              should look like, who their students are, and what's possible in
              classrooms. Nazar followed 17 elementary PSTs through a fall 2017
              science methods course to understand how these imaginaries
              evolved.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
              <p className="font-semibold text-blue-900 mb-3 text-lg">
                The Intervention: Youth-Created Multimodal Cases
              </p>
              <p className="text-gray-700 text-sm mb-3">
                PSTs engaged with{' '}
                <GlossaryTooltip term="Multimodal Case Studies">
                  multimodal case studies
                </GlossaryTooltip>{' '}
                created by youth from the Great Lakes City Community Center.
                These cases included:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded">
                  <Video className="w-5 h-5 text-blue-600 mb-2" />
                  <p className="text-sm font-medium text-gray-800">
                    Video Documentation
                  </p>
                  <p className="text-xs text-gray-600">
                    Youth explaining their engineering design processes
                  </p>
                </div>
                <div className="bg-white p-3 rounded">
                  <Users className="w-5 h-5 text-blue-600 mb-2" />
                  <p className="text-sm font-medium text-gray-800">
                    Youth Reflections
                  </p>
                  <p className="text-xs text-gray-600">
                    Narratives connecting family/home knowledge to STEM
                  </p>
                </div>
                <div className="bg-white p-3 rounded">
                  <Lightbulb className="w-5 h-5 text-blue-600 mb-2" />
                  <p className="text-sm font-medium text-gray-800">
                    Artifacts & Prototypes
                  </p>
                  <p className="text-xs text-gray-600">
                    Photos and descriptions of youth-designed inventions
                  </p>
                </div>
                <div className="bg-white p-3 rounded">
                  <BookOpen className="w-5 h-5 text-blue-600 mb-2" />
                  <p className="text-sm font-medium text-gray-800">
                    Community Context
                  </p>
                  <p className="text-xs text-gray-600">
                    Stories of community issues that inspired designs
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-gray-800 mb-3">
                How Teaching Imaginaries Shifted:
              </h4>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1 bg-orange-50 border border-orange-300 rounded-lg p-4">
                    <p className="text-xs text-orange-700 font-semibold mb-2">
                      INITIAL IMAGINARY
                    </p>
                    <p className="text-sm text-gray-700">
                      "I'll teach science by following the curriculum guide and
                      using hands-on kits. Students will learn by doing
                      prescribed activities."
                    </p>
                  </div>
                  <div className="flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-primary-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 bg-green-50 border border-green-300 rounded-lg p-4">
                    <p className="text-xs text-green-700 font-semibold mb-2">
                      TRANSFORMED IMAGINARY
                    </p>
                    <p className="text-sm text-gray-700">
                      "I'll create space for students to identify community
                      problems and design solutions using their own knowledge.
                      My role is to support their brilliance."
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1 bg-orange-50 border border-orange-300 rounded-lg p-4">
                    <p className="text-xs text-orange-700 font-semibold mb-2">
                      INITIAL IMAGINARY
                    </p>
                    <p className="text-sm text-gray-700">
                      "Students from low-income families may struggle because
                      they lack resources and science exposure at home."
                    </p>
                  </div>
                  <div className="flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-primary-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 bg-green-50 border border-green-300 rounded-lg p-4">
                    <p className="text-xs text-green-700 font-semibold mb-2">
                      TRANSFORMED IMAGINARY
                    </p>
                    <p className="text-sm text-gray-700">
                      "My students bring rich community knowledge and
                      problem-solving skills from their homes. I need to learn
                      from them and their families."
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
              <p className="font-semibold text-yellow-900 mb-2">
                Critical Insight:
              </p>
              <p className="text-gray-700 text-sm">
                Engaging with youth-created cases was more powerful than
                traditional teacher education texts because{' '}
                <strong>
                  youth shared their own stories in their own voices
                </strong>
                . PSTs couldn't dismiss youth perspectives as "theoretical"—they
                saw real youth doing real engineering grounded in real
                community knowledge.
              </p>
            </div>

            <InteractiveScenario scenario={imaginaryScenario} />
          </Card>
        </Section>

        <Section title="Study 3: Enactments in Practice" icon={<BookOpen />}>
          <Card>
            <p className="text-gray-700 mb-4">
              The third study examined how three PSTs (pseudonyms: Emma, Sophie,
              and Olivia) enacted equity-oriented teaching during a six-week
              engineering unit at Liberty Spanish Immersion School—a diverse
              urban elementary school.
            </p>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5 mb-4">
              <p className="font-semibold text-green-900 mb-3">
                What Made Their Teaching Equity-Oriented?
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      Centered Student Ideas
                    </p>
                    <p className="text-sm text-gray-600">
                      Rather than following a prescribed curriculum, PSTs built
                      on student-generated engineering challenges related to
                      their communities
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      Valued Multiple Languages
                    </p>
                    <p className="text-sm text-gray-600">
                      At this Spanish immersion school, PSTs encouraged students
                      to use Spanish, English, or both to communicate engineering
                      ideas
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      Connected to Community Knowledge
                    </p>
                    <p className="text-sm text-gray-600">
                      PSTs asked students to interview family members and draw on
                      home experiences to inform engineering designs
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      Shared Authority
                    </p>
                    <p className="text-sm text-gray-600">
                      Students had agency in defining problems, choosing
                      solutions, and evaluating success—not just following
                      teacher directions
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <p className="font-semibold text-blue-900 mb-2">
                Example from Practice:
              </p>
              <p className="text-gray-700 text-sm italic">
                When a group of students wanted to design a device to help their
                abuelas (grandmothers) carry groceries uphill, Emma (one of the
                PSTs) didn't redirect them to a "simpler" or more "standard"
                engineering challenge. Instead, she helped them research pulley
                systems, interview their grandmothers about their needs, and
                iterate on prototypes. The students' final designs reflected
                both engineering principles AND deep knowledge of their families'
                lives.
              </p>
            </div>

            <ReflectionPrompt
              id="enactment-reflection"
              prompt="Imagine you're planning a science or engineering unit. How might you create space for student-generated questions and community-connected projects? What challenges do you anticipate, and how might you address them?"
            />
          </Card>
        </Section>

        <Section title="Key Takeaways for Preservice Teachers">
          <Card className="bg-gradient-to-br from-primary-50 via-blue-50 to-purple-50">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  ✓
                </div>
                <p className="text-gray-800">
                  <strong>Youth are knowledge producers, not empty vessels.</strong>{' '}
                  They bring valuable community wisdom, cultural practices, and
                  problem-solving skills to STEM learning.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  ✓
                </div>
                <p className="text-gray-800">
                  <strong>Teaching imaginaries matter.</strong> How you envision
                  your students and your role shapes what becomes possible in
                  your classroom.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  ✓
                </div>
                <p className="text-gray-800">
                  <strong>Equity requires transforming practices, not just including
                  diverse students.</strong> Challenge the culture of power in
                  science education.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  ✓
                </div>
                <p className="text-gray-800">
                  <strong>Youth can teach teachers.</strong> When youth share their
                  knowledge and experiences, it transforms how we understand
                  teaching and learning.
                </p>
              </div>
            </div>
          </Card>
        </Section>

        <Section title="Resources">
          <div className="space-y-3">
            <DownloadResource
              title="Questions for Developing Youth-Centered Teaching Imaginaries"
              description="Reflection prompts to examine and expand your vision of teaching"
              type="guide"
              filename="teaching-imaginaries-questions.pdf"
            />
            <DownloadResource
              title="Equity-Oriented Science Teaching Practices Checklist"
              description="Self-assessment tool based on Nazar's research findings"
              type="template"
              filename="equity-teaching-checklist.pdf"
            />
            <DownloadResource
              title="Creating Space for Student-Generated Projects"
              description="Planning guide for implementing youth-driven STEM investigations"
              type="guide"
              filename="student-generated-projects-guide.pdf"
            />
          </div>
        </Section>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => markTabCompleted('youth-educators')}
            className="btn btn-primary text-lg px-8 py-3"
          >
            Mark This Section as Complete
          </button>
        </div>
      </motion.div>
    </div>
  );
};
