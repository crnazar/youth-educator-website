import React, { useEffect } from 'react';
import { Card, Section } from '../components/Card';
import { DownloadResource } from '../components/DownloadResource';
import { ReflectionPrompt } from '../components/ReflectionPrompt';
import { useProgress } from '../context/ProgressContext';
import { FolderOpen, BookOpen, Award, CheckCircle2, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export const Resources: React.FC = () => {
  const { markTabVisited, markTabCompleted, progress } = useProgress();

  useEffect(() => {
    markTabVisited('resources');
  }, [markTabVisited]);

  const totalTabs = 5;
  const completedTabs = Object.values(progress.tabs).filter((tab) => tab.completed).length;
  const visitedTabs = Object.values(progress.tabs).filter((tab) => tab.visited).length;
  const progressPercentage = (completedTabs / totalTabs) * 100;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Resources & Reflection
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Track your learning journey, access downloadable resources, and
            engage in reflective practices to deepen your understanding of
            youth-centered science and engineering education.
          </p>
        </div>

        <Section title="Your Learning Progress" icon={<Award />}>
          <Card className="bg-gradient-to-br from-primary-50 to-blue-50">
            <div className="text-center mb-6">
              <div className="inline-block">
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <motion.circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: '0 440' }}
                      animate={{
                        strokeDasharray: `${(progressPercentage / 100) * 440} 440`,
                      }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#14b8a6" />
                        <stop offset="100%" stopColor="#f97316" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-800">
                        {Math.round(progressPercentage)}%
                      </div>
                      <div className="text-sm text-gray-600">Complete</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-primary-600 mb-1">
                  {visitedTabs}
                </div>
                <div className="text-sm text-gray-600">Sections Visited</div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {completedTabs}
                </div>
                <div className="text-sm text-gray-600">Sections Completed</div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-secondary-600 mb-1">
                  {progress.downloads.length}
                </div>
                <div className="text-sm text-gray-600">Resources Downloaded</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-5">
              <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Section Completion Status
              </h4>
              <div className="space-y-2">
                {[
                  { id: 'frameworks', name: 'Theoretical Frameworks' },
                  { id: 'youth-educators', name: 'Youth as Teacher Educators' },
                  { id: 'engineering-place', name: 'Engaging Engineering in Place' },
                  { id: 'practice-based', name: 'Practice-Based Approaches' },
                  { id: 'resources', name: 'Resources & Reflection' },
                ].map((section) => (
                  <div
                    key={section.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded"
                  >
                    <span className="text-gray-700">{section.name}</span>
                    <div className="flex items-center gap-2">
                      {progress.tabs[section.id]?.completed && (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      )}
                      {progress.tabs[section.id]?.visited &&
                        !progress.tabs[section.id]?.completed && (
                          <div className="text-sm text-yellow-600 font-medium">
                            In Progress
                          </div>
                        )}
                      {!progress.tabs[section.id]?.visited && (
                        <div className="text-sm text-gray-400">Not Started</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {progressPercentage === 100 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="mt-6 bg-gradient-to-r from-green-100 to-green-200 border-2 border-green-400 rounded-lg p-6 text-center"
              >
                <Award className="w-16 h-16 text-green-700 mx-auto mb-3" />
                <h3 className="text-2xl font-bold text-green-900 mb-2">
                  Congratulations!
                </h3>
                <p className="text-green-800">
                  You've completed all sections of Youth as Teacher Educators.
                  You're now equipped with frameworks and practices for
                  equity-oriented science and engineering teaching!
                </p>
              </motion.div>
            )}
          </Card>
        </Section>

        <Section title="Self-Assessment Tools" icon={<FileText />}>
          <Card>
            <p className="text-gray-700 mb-4">
              Use these self-assessment tools to reflect on your current
              practices and identify areas for growth in equity-oriented
              teaching.
            </p>

            <div className="space-y-6">
              <div className="bg-blue-50 p-5 rounded-lg">
                <h4 className="font-bold text-blue-900 mb-3">
                  Teaching Beliefs Self-Assessment
                </h4>
                <p className="text-sm text-gray-700 mb-4">
                  Reflect on your current beliefs about students, knowledge, and
                  teaching. Rate yourself on each statement (1=Strongly
                  Disagree, 5=Strongly Agree):
                </p>
                <div className="space-y-3">
                  {[
                    'I view my students from marginalized communities as bringing valuable knowledge to science learning.',
                    'I actively challenge deficit narratives about certain students or families.',
                    'I create space for students to use their home languages in science class.',
                    'I position community knowledge as legitimate scientific knowledge, not just "background."',
                    'I allow students to identify their own problems to investigate, rather than always teacher-determined.',
                    'I seek out and learn from families and community members as experts.',
                  ].map((statement, index) => (
                    <div key={index} className="bg-white p-3 rounded shadow-sm">
                      <p className="text-sm text-gray-800 mb-2">{statement}</p>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <button
                            key={rating}
                            className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-primary-500 hover:bg-primary-50 text-sm font-medium"
                          >
                            {rating}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mt-4 italic">
                  Note: In a production version, these would save your responses
                  and provide personalized feedback.
                </p>
              </div>

              <ReflectionPrompt
                id="teaching-identity-reflection"
                prompt="How has engaging with this content shaped your teaching identity? What beliefs or practices do you want to change? What strengths do you want to build on?"
              />
            </div>
          </Card>
        </Section>

        <Section title="Academic Readings & Key Publications" icon={<BookOpen />}>
          <Card>
            <h4 className="font-bold text-gray-800 mb-4">
              Core Publications by Dr. Christina Restrepo Nazar:
            </h4>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">
                  Nazar, C. R. (2018). <em>Youth as teacher educators</em>
                </h5>
                <p className="text-sm text-gray-600 mb-2">
                  Doctoral dissertation, Michigan State University. Winner of
                  the 2020 AACTE Outstanding Dissertation Award.
                </p>
                <p className="text-xs text-gray-500 italic">
                  Available through ProQuest Dissertations & Theses Global.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">
                  Nazar, C. R., Calabrese Barton, A., & Morris, C. (2019).
                </h5>
                <p className="text-sm text-gray-600 mb-2">
                  Critically engaging engineering in place by localizing
                  counternarratives in engineering design.
                </p>
                <p className="text-xs text-gray-500">
                  <em>Journal of Research in Science Teaching</em>
                </p>
              </div>
            </div>

            <h4 className="font-bold text-gray-800 mb-4">
              Related Framework Publications:
            </h4>

            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">
                  Calabrese Barton, A., & Tan, E. (2020).
                </h5>
                <p className="text-sm text-gray-600 mb-2">
                  Beyond equity as inclusion: A framework of "rightful presence"
                  for guiding justice-oriented studies in teaching and learning.
                </p>
                <p className="text-xs text-gray-500">
                  <em>Educational Researcher, 49</em>(6), 433-440.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">
                  Tan, E., & Calabrese Barton, A. (2018).
                </h5>
                <p className="text-sm text-gray-600 mb-2">
                  Towards critical justice: Exploring intersectionality in
                  community-based STEM-rich making with youth from marginalized
                  communities.
                </p>
                <p className="text-xs text-gray-500">
                  <em>Equity & Excellence in Education, 51</em>(1), 48-61.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">
                  Tan, E. (2019).
                </h5>
                <p className="text-sm text-gray-600 mb-2">
                  <em>
                    Engineering for sustainable communities: An epistemological
                    study of youth engineering for the common good
                  </em>
                  .
                </p>
                <p className="text-xs text-gray-500">
                  Doctoral dissertation, University of North Carolina at
                  Greensboro.
                </p>
              </div>
            </div>
          </Card>
        </Section>

        <Section title="Downloadable Resource Library" icon={<FolderOpen />}>
          <Card>
            <p className="text-gray-700 mb-6">
              Access all downloadable templates, guides, and tools from across
              the website in one place:
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">
                  Planning & Implementation Tools
                </h4>
                <div className="space-y-3">
                  <DownloadResource
                    title="YPAR Planning Template"
                    description="Step-by-step guide for designing youth participatory action research projects"
                    type="template"
                    filename="ypar-planning-template.pdf"
                  />
                  <DownloadResource
                    title="EfSC Unit Plan Template"
                    description="Framework for planning Engineering for Sustainable Communities units"
                    type="template"
                    filename="efsc-unit-plan.pdf"
                  />
                  <DownloadResource
                    title="Critically Engaging Engineering in Place: Planning Guide"
                    description="Step-by-step framework for implementing place-based engineering units"
                    type="guide"
                    filename="engineering-in-place-planning.pdf"
                  />
                  <DownloadResource
                    title="Creating Space for Student-Generated Projects"
                    description="Planning guide for implementing youth-driven STEM investigations"
                    type="guide"
                    filename="student-generated-projects-guide.pdf"
                  />
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-3">
                  Student-Facing Resources
                </h4>
                <div className="space-y-3">
                  <DownloadResource
                    title="Community Ethnography Student Handout"
                    description="Student-facing protocols for conducting community investigations"
                    type="guide"
                    filename="community-ethnography-handout.pdf"
                  />
                  <DownloadResource
                    title="Community Ethnography Protocol for Students"
                    description="Student-facing guide for investigating community knowledge and concerns"
                    type="template"
                    filename="community-ethnography-protocol.pdf"
                  />
                  <DownloadResource
                    title="Youth-Led Engineering Project Showcase Template"
                    description="Help students document and present their place-based engineering work"
                    type="template"
                    filename="project-showcase-template.pdf"
                  />
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-3">
                  Self-Assessment & Reflection Tools
                </h4>
                <div className="space-y-3">
                  <DownloadResource
                    title="Epistemological Self-Assessment"
                    description="Reflection tool to examine your own beliefs about knowledge and learning"
                    type="template"
                    filename="epistemological-self-assessment.pdf"
                  />
                  <DownloadResource
                    title="Equity-Oriented Science Teaching Practices Checklist"
                    description="Self-assessment tool based on Nazar's research findings"
                    type="template"
                    filename="equity-teaching-checklist.pdf"
                  />
                  <DownloadResource
                    title="Questions for Developing Youth-Centered Teaching Imaginaries"
                    description="Reflection prompts to examine and expand your vision of teaching"
                    type="guide"
                    filename="teaching-imaginaries-questions.pdf"
                  />
                  <DownloadResource
                    title="Assessment Tools for Equity-Oriented Teaching"
                    description="Rubrics and reflection tools that honor multiple epistemologies"
                    type="guide"
                    filename="equity-assessment-tools.pdf"
                  />
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-3">
                  Theoretical Framework Resources
                </h4>
                <div className="space-y-3">
                  <DownloadResource
                    title="Theoretical Frameworks Visual Summary"
                    description="One-page visual guide to key epistemological frameworks"
                    type="pdf"
                    filename="theoretical-frameworks-summary.pdf"
                  />
                  <DownloadResource
                    title="Identifying Master Narratives Activity"
                    description="Classroom activity for exploring dominant narratives in science education"
                    type="guide"
                    filename="master-narratives-activity.pdf"
                  />
                </div>
              </div>
            </div>

            {progress.downloads.length > 0 && (
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <h5 className="font-semibold text-green-900 mb-2">
                  Your Downloaded Resources:
                </h5>
                <ul className="text-sm text-gray-700 space-y-1">
                  {progress.downloads.map((download, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      {download}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </Section>

        <Section title="Final Reflections">
          <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
            <h4 className="font-bold text-purple-900 mb-4 text-lg">
              Synthesizing Your Learning
            </h4>

            <ReflectionPrompt
              id="synthesis-reflection-1"
              prompt="How has your understanding of 'equity' in science education evolved through this learning experience? What does equity mean to you now?"
            />

            <ReflectionPrompt
              id="synthesis-reflection-2"
              prompt="Choose one framework or practice from this website that resonates most with you. How do you plan to implement it in your teaching? What support or resources will you need?"
            />

            <ReflectionPrompt
              id="synthesis-reflection-3"
              prompt="What is one master narrative about students, science, or teaching that you are committed to challenging in your practice? How will you do this?"
            />

            <ReflectionPrompt
              id="action-commitment"
              prompt="Write a concrete action commitment: What is ONE thing you will do differently in your next science/engineering lesson based on what you've learned? Be specific about when, where, and how."
            />
          </Card>
        </Section>

        <Section title="Continue Learning">
          <Card>
            <h4 className="font-bold text-gray-800 mb-4">
              Next Steps for Your Journey:
            </h4>
            <div className="space-y-3 text-gray-700">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <p>
                  <strong>Connect with colleagues:</strong> Share what you've
                  learned with peers in your teacher education program or
                  professional learning community.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <p>
                  <strong>Read the original research:</strong> Access Nazar's
                  dissertation and related publications to deepen your
                  understanding.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <p>
                  <strong>Start small:</strong> Try one practice or framework in
                  your next lesson. Reflect on what worked and what you learned.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  4
                </div>
                <p>
                  <strong>Listen to youth:</strong> Talk with students about
                  their communities, families, and knowledge. Let them teach you.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  5
                </div>
                <p>
                  <strong>Revisit this site:</strong> Return to sections as you
                  implement new practices. Your understanding will deepen with
                  experience.
                </p>
              </div>
            </div>
          </Card>
        </Section>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => markTabCompleted('resources')}
            className="btn btn-primary text-lg px-8 py-3"
          >
            Mark This Section as Complete
          </button>
        </div>
      </motion.div>
    </div>
  );
};
