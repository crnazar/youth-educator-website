import React, { useEffect } from 'react';
import { Card, Section } from '../components/Card';
import { GlossaryTooltip } from '../components/GlossaryTooltip';
import { InteractiveScenario } from '../components/InteractiveScenario';
import { ReflectionPrompt } from '../components/ReflectionPrompt';
import { DownloadResource } from '../components/DownloadResource';
import { useProgress } from '../context/ProgressContext';
import { Wrench, Users, Search, GitBranch, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export const PracticeBased: React.FC = () => {
  const { markTabVisited, markTabCompleted } = useProgress();

  useEffect(() => {
    markTabVisited('practice-based');
  }, [markTabVisited]);

  const pedagogyScenario = {
    id: 'choosing-pedagogy',
    title: 'Scenario: Selecting Your Pedagogical Approach',
    description:
      'You want to teach a unit on water quality that honors student knowledge and addresses community concerns. Which pedagogical approach would you choose?',
    options: [
      {
        text: 'Traditional inquiry: Students follow a lab protocol to test water samples, then answer comprehension questions.',
        feedback:
          'This approach may teach scientific skills but doesn\'t connect to community context, center youth knowledge, or create opportunities for action. It treats science as divorced from students\' lives.',
        isRecommended: false,
      },
      {
        text: 'Youth-Participatory Action Research: Students investigate water quality in their neighborhood, interview community members, and present findings to local officials.',
        feedback:
          'Excellent! YPAR positions youth as co-researchers addressing real community issues. It honors local knowledge, develops research skills, and creates pathways for community action.',
        isRecommended: true,
      },
      {
        text: 'Teacher-led community project: You identify a water issue, design the investigation, and have students collect data you\'ve determined is important.',
        feedback:
          'While community-connected, this approach centers teacher knowledge rather than youth expertise. Students execute your vision instead of developing their own questions and investigations.',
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
            Practice-Based Approaches for Equity-Oriented Teaching
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            This section provides concrete pedagogical frameworks and
            methodologies for teaching science and engineering in ways that
            center youth knowledge, honor community wisdom, and work toward
            justice.
          </p>
        </div>

        <Section
          title="Social Design Experiments"
          icon={<GitBranch />}
        >
          <Card>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Social Design Experiment">
                Social Design Experiments
              </GlossaryTooltip>{' '}
              are a research and pedagogical methodology that organizes learning
              around transforming educational and social circumstances. Unlike
              traditional teaching that accepts existing structures, social
              design experiments actively work to change unjust systems.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-100 p-5 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-3">
                  Traditional Teaching
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Accepts existing school structures</li>
                  <li>• Focuses on individual student achievement</li>
                  <li>• Learning is divorced from social action</li>
                  <li>• Teacher as sole expert</li>
                  <li>• Success = test scores and grades</li>
                </ul>
              </div>
              <div className="bg-primary-100 p-5 rounded-lg">
                <h4 className="font-bold text-primary-900 mb-3">
                  Social Design Experiment
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Questions and transforms unjust structures</li>
                  <li>• Focuses on collective transformation</li>
                  <li>• Learning is tied to social change</li>
                  <li>• Youth and teachers co-design learning</li>
                  <li>• Success = transformed circumstances and identities</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-lg mb-4">
              <p className="font-semibold text-blue-900 mb-3">
                Key Principles of Social Design Experiments:
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                <p>
                  <strong>1. Design WITH, not FOR:</strong> Youth are
                  co-designers of learning experiences, not recipients of
                  pre-planned activities.
                </p>
                <p>
                  <strong>2. Focus on transformation:</strong> The goal is
                  changing educational and social circumstances, not just
                  individual learning.
                </p>
                <p>
                  <strong>3. Iterative and responsive:</strong> Design evolves
                  based on what emerges from the community, not a fixed
                  predetermined plan.
                </p>
                <p>
                  <strong>4. Research AND practice:</strong> You study the
                  intervention while implementing it, learning what works for
                  equity.
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="font-semibold text-yellow-900 mb-2">
                Example: Nazar's Dissertation as Social Design Experiment
              </p>
              <p className="text-sm text-gray-700">
                Nazar's research wasn't just studying youth—it was co-designing
                with youth to transform teacher education. Youth created
                multimodal cases, which transformed how PSTs understood
                teaching. The research both studied AND enacted change in the
                educational system.
              </p>
            </div>
          </Card>
        </Section>

        <Section
          title="Youth-Participatory Action Research (YPAR)"
          icon={<Search />}
        >
          <Card>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Youth-Participatory Action Research (YPAR)">
                YPAR
              </GlossaryTooltip>{' '}
              positions youth as co-researchers who investigate issues in their
              own communities and take action to create change. It fundamentally
              shifts power dynamics in research and learning.
            </p>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
              <h4 className="font-bold text-purple-900 mb-4 text-lg">
                The YPAR Cycle:
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">
                      Identify Community Issues
                    </p>
                    <p className="text-sm text-gray-600">
                      Youth determine what problems matter in their communities,
                      drawing on lived experience
                    </p>
                  </div>
                </div>
                <div className="flex justify-center text-purple-400">→</div>
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">
                      Co-Design Research
                    </p>
                    <p className="text-sm text-gray-600">
                      Youth and educators together develop research questions,
                      methods, and data collection tools
                    </p>
                  </div>
                </div>
                <div className="flex justify-center text-purple-400">→</div>
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">
                      Conduct Investigation
                    </p>
                    <p className="text-sm text-gray-600">
                      Youth collect and analyze data, using both community and
                      disciplinary knowledge
                    </p>
                  </div>
                </div>
                <div className="flex justify-center text-purple-400">→</div>
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                    4
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">Take Action</p>
                    <p className="text-sm text-gray-600">
                      Youth use findings to advocate for change: present to
                      officials, create campaigns, design solutions
                    </p>
                  </div>
                </div>
                <div className="flex justify-center text-purple-400">→</div>
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                    5
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">
                      Reflect & Iterate
                    </p>
                    <p className="text-sm text-gray-600">
                      Analyze what worked, what changed, and what new questions
                      emerged
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h5 className="font-semibold text-green-900 mb-2">
                  Traditional Research Epistemology
                </h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Researchers study communities as "subjects"</li>
                  <li>• Objectivity means distance from participants</li>
                  <li>• Knowledge produced for academic audiences</li>
                  <li>• Communities don't shape research questions</li>
                  <li>• Goal is generalizable findings</li>
                </ul>
              </div>
              <div className="bg-primary-50 p-4 rounded-lg">
                <h5 className="font-semibold text-primary-900 mb-2">
                  YPAR Epistemology
                </h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Youth are co-researchers with expertise</li>
                  <li>• Insider knowledge is essential, not bias</li>
                  <li>• Knowledge produced for community action</li>
                  <li>• Communities define what matters to study</li>
                  <li>• Goal is transformation and justice</li>
                </ul>
              </div>
            </div>

            <InteractiveScenario scenario={pedagogyScenario} />
          </Card>

          <ReflectionPrompt
            id="ypar-planning"
            prompt="Identify a potential YPAR project for your classroom or field placement. What community issue might students investigate? How would you support them in developing research questions and methods? What action might result from their findings?"
          />
        </Section>

        <Section
          title="Engineering for Sustainable Communities (EfSC)"
          icon={<Globe />}
        >
          <Card>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Engineering for Sustainable Communities (EfSC)">
                Engineering for Sustainable Communities (EfSC)
              </GlossaryTooltip>{' '}
              is a framework developed by Calabrese Barton and Tan that
              integrates <GlossaryTooltip term="Community Ethnography">community ethnography</GlossaryTooltip>{' '}
              with engineering design to address sustainability issues defined
              by communities themselves.
            </p>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5 mb-6">
              <h4 className="font-bold text-green-900 mb-4">
                Two Complementary Epistemic Toolsets:
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Search className="w-6 h-6 text-green-700" />
                    <h5 className="font-semibold text-green-900">
                      Community Engineering & Ethnography Tools
                    </h5>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>
                        <strong>Observing:</strong> Systematically documenting
                        community environments and practices
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>
                        <strong>Interviewing:</strong> Learning from community
                        members' knowledge and experiences
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>
                        <strong>Mapping:</strong> Visualizing community assets,
                        challenges, and infrastructure
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>
                        <strong>Analyzing patterns:</strong> Identifying trends
                        and relationships in community data
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Wrench className="w-6 h-6 text-blue-700" />
                    <h5 className="font-semibold text-blue-900">
                      Integrating Perspectives in Design
                    </h5>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>
                        <strong>Defining problems:</strong> Using community
                        ethnography to frame engineering challenges
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>
                        <strong>Brainstorming solutions:</strong> Drawing on
                        both community wisdom and engineering principles
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>
                        <strong>Prototyping:</strong> Iterating with community
                        feedback and technical constraints
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>
                        <strong>Evaluating:</strong> Assessing success using
                        community-defined criteria
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-5 rounded-lg mb-4">
              <h4 className="font-bold text-blue-900 mb-3">
                Example EfSC Unit: Middle School Sustainable Communities
              </h4>
              <div className="space-y-3 text-sm text-gray-700">
                <p>
                  <strong>Week 1-2:</strong> Students conduct community
                  ethnography, interviewing family members and neighbors about
                  sustainability challenges (e.g., energy costs, waste, urban
                  heat).
                </p>
                <p>
                  <strong>Week 3-4:</strong> Students map community resources
                  and constraints, analyzing patterns in their ethnographic data
                  to identify priority issues.
                </p>
                <p>
                  <strong>Week 5-6:</strong> Students design engineering
                  solutions grounded in community knowledge (e.g., community
                  gardens informed by traditional agricultural practices, solar
                  solutions based on family energy use patterns).
                </p>
                <p>
                  <strong>Week 7-8:</strong> Students prototype, test with
                  community members, iterate based on feedback, and present to
                  authentic audiences.
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <p className="font-semibold text-yellow-900 mb-2">
                Why EfSC Matters for Equity:
              </p>
              <p className="text-sm text-gray-700">
                EfSC ensures that "sustainability" isn't defined by outsiders or
                textbooks but by the communities experiencing environmental
                challenges. It positions community members—often from
                marginalized backgrounds—as holding essential ecological and
                cultural knowledge for solving complex problems.
              </p>
            </div>
          </Card>
        </Section>

        <Section
          title="Community Ethnography as Pedagogy"
          icon={<Users />}
        >
          <Card>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Community Ethnography">
                Community ethnography
              </GlossaryTooltip>{' '}
              as a pedagogical approach invites students to systematically study
              their own communities—not as "research subjects" but as sources
              of wisdom and expertise. This approach is central to both YPAR and
              EfSC.
            </p>

            <div className="bg-purple-50 p-5 rounded-lg mb-4">
              <h4 className="font-bold text-purple-900 mb-3">
                Three Guiding Tenets (from Nazar's Research):
              </h4>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded shadow-sm">
                  <h5 className="font-semibold text-gray-800 mb-2">
                    1. Coplanning
                  </h5>
                  <p className="text-sm text-gray-700">
                    Youth and educators together determine what to investigate,
                    how to investigate it, and why it matters. Youth expertise
                    about their communities guides the process.
                  </p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm">
                  <h5 className="font-semibold text-gray-800 mb-2">
                    2. Coproduction
                  </h5>
                  <p className="text-sm text-gray-700">
                    Knowledge is created collaboratively—youth, families,
                    community members, and educators all contribute. No single
                    voice has monopoly on truth.
                  </p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm">
                  <h5 className="font-semibold text-gray-800 mb-2">
                    3. Community Ethnography
                  </h5>
                  <p className="text-sm text-gray-700">
                    Systematic investigation of community culture, practices, and
                    knowledge using methods like interviews, observations,
                    artifact collection, and participatory mapping.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-3">
                Sample Community Ethnography Student Project:
              </h5>
              <div className="space-y-2 text-sm text-gray-700">
                <p>
                  <strong>Research Question:</strong> "How do families in our
                  neighborhood stay cool during heat waves?"
                </p>
                <p>
                  <strong>Methods:</strong> Students interview 3-5 family
                  members/neighbors, photograph cooling strategies (shade
                  structures, fans, clothing), map cool spots in the
                  neighborhood, analyze utility bills (with permission).
                </p>
                <p>
                  <strong>Findings:</strong> Students discover traditional
                  knowledge (opening/closing windows strategically, using
                  specific building materials), identify cooling inequities
                  (some areas lack tree canopy), and connect to physics concepts
                  (heat transfer, insulation, evaporation).
                </p>
                <p>
                  <strong>Action:</strong> Students present to city council
                  about urban heat islands, propose community cooling centers,
                  design low-cost cooling solutions informed by traditional
                  practices.
                </p>
              </div>
            </div>
          </Card>
        </Section>

        <Section title="Navigating Multiple Epistemologies in Practice">
          <Card>
            <p className="text-gray-700 mb-4">
              How do teachers support students in{' '}
              <GlossaryTooltip term="Epistemological Border-Crossing">
                epistemological border-crossing
              </GlossaryTooltip>{' '}
              without privileging disciplinary knowledge over community
              knowledge?
            </p>

            <div className="space-y-3 mb-6">
              <div className="bg-green-50 border-l-4 border-green-500 p-4">
                <p className="font-semibold text-green-900 mb-2">
                  ✓ Teacher Move: Make Epistemologies Explicit
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  Name different knowledge systems openly: "This is what the
                  textbook says. This is what your grandmother shared. Both are
                  valuable—let's think about how they connect and where they
                  differ."
                </p>
                <p className="text-xs text-gray-600 italic">
                  Example: In a gardening unit, explicitly discuss Indigenous
                  agricultural knowledge, scientific soil chemistry, and family
                  growing traditions as different but complementary ways of
                  knowing.
                </p>
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 p-4">
                <p className="font-semibold text-green-900 mb-2">
                  ✓ Teacher Move: Validate Home Languages & Practices
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  Encourage <GlossaryTooltip term="Syncretic Literacy">syncretic literacy</GlossaryTooltip>—
                  students blending languages and cultural resources. Don't
                  require "academic English" as the only legitimate mode of
                  scientific communication.
                </p>
                <p className="text-xs text-gray-600 italic">
                  Example: Invite students to code-switch, use home language
                  for brainstorming, incorporate cultural metaphors when
                  explaining scientific concepts.
                </p>
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 p-4">
                <p className="font-semibold text-green-900 mb-2">
                  ✓ Teacher Move: Center Community Wisdom in Assessment
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  Assess how well students draw on{' '}
                  <GlossaryTooltip term="Funds of Knowledge">
                    funds of knowledge
                  </GlossaryTooltip>
                  , not just how well they parrot textbook definitions.
                </p>
                <p className="text-xs text-gray-600 italic">
                  Example: Rubric includes: "Integrates family/community
                  knowledge into scientific explanations" and "Demonstrates
                  respect for multiple knowledge systems."
                </p>
              </div>

              <div className="bg-red-50 border-l-4 border-red-500 p-4">
                <p className="font-semibold text-red-900 mb-2">
                  ✗ What NOT to Do: Hierarchize Knowledge Systems
                </p>
                <p className="text-sm text-gray-700">
                  Avoid framing scientific knowledge as "correct" and community
                  knowledge as "interesting but not rigorous." This reinforces
                  epistemic injustice.
                </p>
              </div>
            </div>

            <ReflectionPrompt
              id="epistemology-navigation"
              prompt="Think about a recent or upcoming science lesson. What different epistemologies might your students bring? How can you create space for epistemological border-crossing while honoring all knowledge systems?"
            />
          </Card>
        </Section>

        <Section title="Resources">
          <div className="space-y-3">
            <DownloadResource
              title="YPAR Planning Template"
              description="Step-by-step guide for designing youth participatory action research projects"
              type="template"
              filename="ypar-planning-template.pdf"
            />
            <DownloadResource
              title="Community Ethnography Student Handout"
              description="Student-facing protocols for conducting community investigations"
              type="guide"
              filename="community-ethnography-handout.pdf"
            />
            <DownloadResource
              title="EfSC Unit Plan Template"
              description="Framework for planning Engineering for Sustainable Communities units"
              type="template"
              filename="efsc-unit-plan.pdf"
            />
            <DownloadResource
              title="Assessment Tools for Equity-Oriented Teaching"
              description="Rubrics and reflection tools that honor multiple epistemologies"
              type="guide"
              filename="equity-assessment-tools.pdf"
            />
          </div>
        </Section>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => markTabCompleted('practice-based')}
            className="btn btn-primary text-lg px-8 py-3"
          >
            Mark This Section as Complete
          </button>
        </div>
      </motion.div>
    </div>
  );
};
