import React, { useEffect } from 'react';
import { Card, Section } from '../components/Card';
import { GlossaryTooltip } from '../components/GlossaryTooltip';
import { InteractiveScenario } from '../components/InteractiveScenario';
import { ReflectionPrompt } from '../components/ReflectionPrompt';
import { DownloadResource } from '../components/DownloadResource';
import { useProgress } from '../context/ProgressContext';
import { Layers, Users, MapPin, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const TheoreticalFrameworks: React.FC = () => {
  const { markTabVisited, markTabCompleted } = useProgress();

  useEffect(() => {
    markTabVisited('frameworks');
  }, [markTabVisited]);

  const approachScenario = {
    id: 'deficit-vs-asset',
    title: 'Scenario: Student Shares Home Knowledge',
    description:
      'A student mentions that their family uses thanakha (a traditional Burmese sun protection paste) when discussing climate and sun protection in science class. How do you respond?',
    options: [
      {
        text: 'Acknowledge it briefly but redirect to "real" science concepts about UV protection and SPF ratings.',
        feedback:
          'This response treats community knowledge as separate from science, missing an opportunity to show how scientific concepts exist in cultural practices. It reinforces a deficit view.',
        isRecommended: false,
      },
      {
        text: 'Ask the student to explain how thanakha works, connect it to scientific concepts of UV protection, and explore its cultural significance.',
        feedback:
          'Excellent! This centers student knowledge as legitimate scientific knowledge, creates epistemological border-crossing opportunities, and validates cultural practices as integral to understanding science.',
        isRecommended: true,
      },
      {
        text: 'Have a separate "cultural day" later in the unit where students can share traditions.',
        feedback:
          'While well-intentioned, this segregates cultural knowledge from science, suggesting it\'s supplementary rather than integral. It misses the chance to show how science exists within cultural practices.',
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
            Theoretical Frameworks for Youth-Centered Teaching
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            This section introduces the epistemological foundations that ground
            equity-oriented science and engineering education. These frameworks
            challenge traditional deficit perspectives and position youth from
            marginalized communities as essential knowledge producers in STEM.
          </p>
        </div>

        <Section title="Youth as Knowledge Producers" icon={<Users />}>
          <Card>
            <p className="text-gray-700 mb-4">
              Traditional science education often operates from a{' '}
              <strong>deficit perspective</strong>, viewing youth from
              marginalized communities as lacking the knowledge, language, or
              culture needed for science. This framework challenges that view.
            </p>
            <div className="bg-primary-50 border-l-4 border-primary-600 p-4 mb-4">
              <p className="font-semibold text-primary-900 mb-2">
                Core Principle:
              </p>
              <p className="text-gray-800">
                Youth knowledge is <strong>essential, not supplementary</strong>
                . Their ways of knowing, cultural practices, and community
                wisdom are legitimate forms of scientific knowledge that should
                be centered in teaching and learning.
              </p>
            </div>
            <p className="text-gray-700 mb-4">
              This shift requires moving from asking "What do these students
              lack?" to "What brilliance do these students bring?"
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="font-bold text-red-800 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Deficit Perspective
                </div>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• "These students don't speak academic English"</li>
                  <li>• "They lack science background"</li>
                  <li>• "Their families don't value education"</li>
                  <li>• "We need to fix their knowledge gaps"</li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="font-bold text-green-800 mb-2 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Asset-Based Perspective
                </div>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>
                    • "These students navigate multiple languages brilliantly"
                  </li>
                  <li>• "They bring rich community knowledge"</li>
                  <li>• "Their families hold valuable expertise"</li>
                  <li>• "We need to build on their strengths"</li>
                </ul>
              </div>
            </div>
          </Card>

          <InteractiveScenario scenario={approachScenario} />
        </Section>

        <Section title="Multiple Epistemologies Framework" icon={<Layers />}>
          <Card>
            <p className="text-gray-700 mb-4">
              An <strong>epistemology</strong> is a way of knowing—a system for
              understanding what counts as knowledge and how knowledge is
              produced. Youth from marginalized communities regularly navigate
              multiple epistemologies:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
                <div className="font-bold text-blue-900 mb-2">
                  Community Knowledge
                </div>
                <p className="text-sm text-gray-700">
                  Wisdom passed down through generations, local practices,
                  community problem-solving
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
                <div className="font-bold text-purple-900 mb-2">
                  Cultural Practices
                </div>
                <p className="text-sm text-gray-700">
                  Indigenous knowledge, traditional ecological knowledge,
                  cultural ways of being
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
                <div className="font-bold text-green-900 mb-2">
                  Disciplinary Science
                </div>
                <p className="text-sm text-gray-700">
                  Scientific method, peer review, empirical evidence,
                  disciplinary norms
                </p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
                <div className="font-bold text-orange-900 mb-2">
                  School Knowledge
                </div>
                <p className="text-sm text-gray-700">
                  Academic discourse, standardized expectations, institutional
                  norms
                </p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Epistemological Border-Crossing">
                Epistemological border-crossing
              </GlossaryTooltip>{' '}
              occurs when youth move between these different knowledge systems.
              Rather than asking youth to abandon their home epistemologies,
              equity-oriented teaching helps youth navigate across epistemologies
              while recognizing the power dynamics at play.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <p className="font-semibold text-yellow-900 mb-2">Example:</p>
              <p className="text-gray-700 text-sm">
                A Karen refugee student brings knowledge of traditional
                gardening practices from their family. A teacher practicing
                multiple epistemologies helps the student connect this to
                ecological science concepts, values both knowledge systems, and
                explores how each offers unique insights into plant biology and
                sustainability.
              </p>
            </div>
          </Card>
        </Section>

        <Section
          title="Rightful Presence vs. Equity as Inclusion"
          icon={<Users />}
        >
          <Card>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Rightful Presence">
                Rightful Presence
              </GlossaryTooltip>{' '}
              (Calabrese Barton & Tan, 2020) goes beyond traditional notions of
              equity and inclusion. It's not about making space for marginalized
              youth in existing STEM structures—it's about recognizing that{' '}
              <strong>
                youth from marginalized communities already belong in STEM, and
                their ways of knowing are essential to science and engineering.
              </strong>
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-3 text-left font-semibold"></th>
                    <th className="p-3 text-left font-semibold text-orange-800">
                      Equity as Inclusion
                    </th>
                    <th className="p-3 text-left font-semibold text-primary-800">
                      Rightful Presence
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-3 font-medium">Goal</td>
                    <td className="p-3 text-gray-700">
                      Help marginalized youth access existing STEM opportunities
                    </td>
                    <td className="p-3 text-gray-700">
                      Recognize youth already belong; transform STEM to be more
                      just
                    </td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3 font-medium">View of youth</td>
                    <td className="p-3 text-gray-700">
                      Need support to succeed in STEM
                    </td>
                    <td className="p-3 text-gray-700">
                      Bring essential knowledge to STEM
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-medium">What changes</td>
                    <td className="p-3 text-gray-700">
                      Youth adapt to STEM culture
                    </td>
                    <td className="p-3 text-gray-700">
                      STEM culture transforms to honor all epistemologies
                    </td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3 font-medium">Example</td>
                    <td className="p-3 text-gray-700">
                      "We'll help you learn to talk like a scientist"
                    </td>
                    <td className="p-3 text-gray-700">
                      "Your ways of knowing are scientific and valuable"
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ReflectionPrompt
              id="rightful-presence-reflection"
              prompt="How does your teacher education program position youth from marginalized communities? Do you see examples of 'equity as inclusion' or 'rightful presence'? What would need to change to embrace rightful presence?"
            />
          </Card>
        </Section>

        <Section title="Critical Epistemologies of Place" icon={<MapPin />}>
          <Card>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Critical Epistemologies of Place">
                Critical Epistemologies of Place
              </GlossaryTooltip>{' '}
              recognizes that knowledge is <strong>embodied</strong> and emerges
              from relationships with specific environments and communities. This
              framework has three iterative components:
            </p>

            <div className="space-y-4 mb-6">
              <motion.div
                className="bg-gradient-to-r from-red-50 to-red-100 p-5 rounded-lg border-l-4 border-red-500"
                whileHover={{ scale: 1.02 }}
              >
                <div className="font-bold text-red-900 mb-2 text-lg">
                  1. Challenge Dominant Narratives
                </div>
                <p className="text-gray-700 text-sm mb-2">
                  Question{' '}
                  <GlossaryTooltip term="Master Narratives">
                    master narratives
                  </GlossaryTooltip>{' '}
                  about science, place, and community. Who gets to define
                  problems? Whose knowledge counts?
                </p>
                <p className="text-xs text-gray-600 italic">
                  Example: Instead of accepting that "this community has
                  environmental problems," ask "What assets and wisdom does this
                  community hold about their environment?"
                </p>
              </motion.div>

              <motion.div
                className="bg-gradient-to-r from-primary-50 to-primary-100 p-5 rounded-lg border-l-4 border-primary-500"
                whileHover={{ scale: 1.02 }}
              >
                <div className="font-bold text-primary-900 mb-2 text-lg">
                  2. Reimagine Practices in Place
                </div>
                <p className="text-gray-700 text-sm mb-2">
                  Ground STEM practices in local contexts, community wisdom, and
                  the lived experiences of youth and their families.
                </p>
                <p className="text-xs text-gray-600 italic">
                  Example: Engineering design starts with community-identified
                  needs, not textbook problems. Solar-paneled hats emerge from
                  youth experiences waiting for buses in hot sun.
                </p>
              </motion.div>

              <motion.div
                className="bg-gradient-to-r from-green-50 to-green-100 p-5 rounded-lg border-l-4 border-green-500"
                whileHover={{ scale: 1.02 }}
              >
                <div className="font-bold text-green-900 mb-2 text-lg">
                  3. Transform STEM Territory
                </div>
                <p className="text-gray-700 text-sm mb-2">
                  Change what STEM looks like, who participates, and what counts
                  as legitimate STEM work.
                </p>
                <p className="text-xs text-gray-600 italic">
                  Example: Youth-created multimodal cases become teacher
                  education resources, transforming who teaches teachers about
                  teaching.
                </p>
              </motion.div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="font-semibold text-blue-900 mb-2">
                Key Insight from Nazar's Research:
              </p>
              <p className="text-gray-700 text-sm">
                When preservice teachers engaged with youth multimodal cases
                grounded in place-based knowledge, they began developing{' '}
                <GlossaryTooltip term="Teaching Imaginaries">
                  teaching imaginaries
                </GlossaryTooltip>{' '}
                that centered youth expertise rather than viewing youth as
                deficient. The teachers reimagined what science teaching could
                look like.
              </p>
            </div>
          </Card>
        </Section>

        <Section title="Counternarratives vs. Master Narratives">
          <Card>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Master Narratives">
                Master narratives
              </GlossaryTooltip>{' '}
              are dominant stories that shape our understanding of the world and
              often reinforce existing power structures. In science education,
              master narratives might include beliefs like:
            </p>

            <div className="bg-gray-100 p-4 rounded-lg mb-4">
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• "Science is objective and culture-neutral"</li>
                <li>
                  • "Good students sit quietly and follow directions"
                </li>
                <li>
                  • "Poor children lack the resources to do advanced STEM"
                </li>
                <li>• "Real science happens in labs, not in communities"</li>
                <li>• "English proficiency is required for scientific thinking"</li>
              </ul>
            </div>

            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Counternarratives">
                Counternarratives
              </GlossaryTooltip>{' '}
              are the stories youth tell that challenge these dominant narratives.
              Nazar's (2018) research revealed how youth counternarratives expose
              the "culture of power" in science education—showing how science
              classrooms privilege certain languages, behaviors, and ways of
              knowing while marginalizing others.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <div className="bg-orange-100 p-3 rounded-t-lg font-semibold text-orange-900">
                  Master Narrative
                </div>
                <div className="bg-orange-50 p-4 rounded-b-lg border border-orange-200 text-sm text-gray-700">
                  "Students who don't speak academic English struggle with
                  higher-order thinking in science."
                </div>
              </div>
              <div>
                <div className="bg-primary-100 p-3 rounded-t-lg font-semibold text-primary-900">
                  Youth Counternarrative
                </div>
                <div className="bg-primary-50 p-4 rounded-b-lg border border-primary-200 text-sm text-gray-700">
                  Youth who are multilingual demonstrate sophisticated
                  engineering design thinking, using translanguaging to solve
                  complex problems and draw on cultural knowledge systems.
                </div>
              </div>
            </div>

            <div className="mt-6">
              <ReflectionPrompt
                id="counternarratives-reflection"
                prompt="What master narratives about students, families, or communities have you encountered in your teacher education program or field placements? What counternarratives might exist that challenge these assumptions?"
              />
            </div>
          </Card>
        </Section>

        <Section title="Resources">
          <div className="space-y-3">
            <DownloadResource
              title="Theoretical Frameworks Visual Summary"
              description="One-page visual guide to key epistemological frameworks"
              type="pdf"
              filename="theoretical-frameworks-summary.pdf"
            />
            <DownloadResource
              title="Self-Assessment: My Epistemological Assumptions"
              description="Reflection tool to examine your own beliefs about knowledge and learning"
              type="template"
              filename="epistemological-self-assessment.pdf"
            />
            <DownloadResource
              title="Identifying Master Narratives Activity"
              description="Classroom activity for exploring dominant narratives in science education"
              type="guide"
              filename="master-narratives-activity.pdf"
            />
          </div>
        </Section>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => markTabCompleted('frameworks')}
            className="btn btn-primary text-lg px-8 py-3"
          >
            Mark This Section as Complete
          </button>
        </div>
      </motion.div>
    </div>
  );
};
