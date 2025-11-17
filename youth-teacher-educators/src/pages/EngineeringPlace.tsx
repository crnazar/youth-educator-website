import React, { useEffect } from 'react';
import { Card, Section } from '../components/Card';
import { GlossaryTooltip } from '../components/GlossaryTooltip';
import { InteractiveScenario } from '../components/InteractiveScenario';
import { ReflectionPrompt } from '../components/ReflectionPrompt';
import { DownloadResource } from '../components/DownloadResource';
import { useProgress } from '../context/ProgressContext';
import { Lightbulb, MapPin, Shirt, Smartphone, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const EngineeringPlace: React.FC = () => {
  const { markTabVisited, markTabCompleted } = useProgress();

  useEffect(() => {
    markTabVisited('engineering-place');
  }, [markTabVisited]);

  const designScenario = {
    id: 'engineering-starting-point',
    title: 'Scenario: Starting an Engineering Unit',
    description:
      'You\'re planning an engineering design unit for your 5th grade class. How do you decide what engineering challenge students will work on?',
    options: [
      {
        text: 'Use the engineering challenge provided in your curriculum (e.g., "Design a bridge that can hold 5 pounds").',
        feedback:
          'While this provides structure, it disconnects engineering from students\' lives and communities. The problem isn\'t meaningful to students, and it misses opportunities to connect to local knowledge.',
        isRecommended: false,
      },
      {
        text: 'Have students investigate problems in their own community, then design solutions grounded in local knowledge and needs.',
        feedback:
          'Excellent! This is Critically Engaging Engineering in Place. Students identify authentic community needs, draw on local wisdom, and create solutions that matter to them and their families.',
        isRecommended: true,
      },
      {
        text: 'Give students a choice between 3-4 pre-selected engineering challenges from the textbook.',
        feedback:
          'While choice is valuable, these challenges are still teacher/curriculum-determined rather than youth-generated. They likely don\'t reflect students\' actual community contexts.',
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
            Engaging Engineering in Place
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            This section explores how to ground engineering design in local
            community contexts and youth expertise through{' '}
            <GlossaryTooltip term="Critical Epistemologies of Place">
              Critical Epistemologies of Place
            </GlossaryTooltip>
            . Learn from powerful examples of youth-led engineering projects
            that honor community wisdom and challenge dominant narratives about
            what engineering looks like.
          </p>
        </div>

        <Section title="Critically Engaging Engineering in Place Framework" icon={<MapPin />}>
          <Card>
            <p className="text-gray-700 mb-4">
              <GlossaryTooltip term="Localizing Counternarratives">
                Localizing counternarratives in engineering design
              </GlossaryTooltip>{' '}
              means grounding engineering practices in the specific knowledge,
              experiences, and concerns of local communities. This framework
              challenges traditional engineering education that treats context
              as irrelevant.
            </p>

            <div className="bg-gradient-to-r from-primary-100 to-blue-100 p-6 rounded-lg mb-6">
              <h4 className="font-bold text-primary-900 mb-4 text-lg">
                The Three-Part Iterative Process:
              </h4>

              <div className="space-y-4">
                <motion.div
                  className="bg-white p-5 rounded-lg shadow-md border-l-4 border-red-500"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-2xl font-bold text-red-700">
                      1
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800 mb-2">
                        Challenge Dominant Narratives
                      </h5>
                      <p className="text-gray-700 text-sm mb-2">
                        Question master narratives about engineering, community
                        "problems," and who gets to define what needs solving.
                      </p>
                      <p className="text-xs text-gray-600 italic">
                        <strong>Example:</strong> Instead of seeing a
                        neighborhood as "lacking resources," ask: What assets and
                        wisdom exist here? What do community members identify as
                        priorities?
                      </p>
                    </div>
                  </div>
                </motion.div>

                <div className="flex justify-center">
                  <svg
                    className="w-8 h-8 text-primary-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </div>

                <motion.div
                  className="bg-white p-5 rounded-lg shadow-md border-l-4 border-primary-500"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-2xl font-bold text-primary-700">
                      2
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800 mb-2">
                        Reimagine Engineering Practices in Place
                      </h5>
                      <p className="text-gray-700 text-sm mb-2">
                        Ground engineering design in local knowledge, community
                        wisdom, and youth lived experiences. Make engineering
                        relevant to their lives.
                      </p>
                      <p className="text-xs text-gray-600 italic">
                        <strong>Example:</strong> Youth design solar-paneled hats
                        because they wait for buses in hot sun. The design emerges
                        from their embodied knowledge of place.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <div className="flex justify-center">
                  <svg
                    className="w-8 h-8 text-primary-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </div>

                <motion.div
                  className="bg-white p-5 rounded-lg shadow-md border-l-4 border-green-500"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl font-bold text-green-700">
                      3
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800 mb-2">
                        Transform STEM Territory
                      </h5>
                      <p className="text-gray-700 text-sm mb-2">
                        Change what engineering looks like, who participates, and
                        what counts as legitimate engineering knowledge. Make STEM
                        more just.
                      </p>
                      <p className="text-xs text-gray-600 italic">
                        <strong>Example:</strong> When youth multimodal cases
                        become teacher education resources, it transforms who gets
                        to teach teachers about engineering.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-4 flex justify-center">
                <svg
                  className="w-12 h-12 text-primary-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>
              <p className="text-center text-sm text-primary-700 mt-2 italic">
                This is an iterative, ongoing process—not a linear sequence
              </p>
            </div>

            <InteractiveScenario scenario={designScenario} />
          </Card>
        </Section>

        <Section title="Youth-Led Project: Faith's Fancy Hat" icon={<Shirt />}>
          <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-purple-900 mb-2">
                  Faith's Fancy Hat: Wearable Engineering
                </h3>
                <p className="text-gray-700 italic">
                  A youth-led engineering project that emerged from lived
                  experience and community knowledge
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-5 mb-4">
              <h4 className="font-bold text-gray-800 mb-3">The Story:</h4>
              <p className="text-gray-700 mb-3">
                Faith, a middle school student at Great Lakes City Community
                Center, identified a real problem from her daily life:{' '}
                <strong>
                  waiting for the bus in intense sun and walking home after dark
                  in an area with limited street lighting.
                </strong>
              </p>
              <p className="text-gray-700 mb-3">
                Rather than being given a textbook engineering challenge, Faith
                drew on her own experiences and knowledge of her neighborhood to
                design <strong>solar-paneled hats with LED lighting</strong>.
                The design served dual purposes: collecting solar energy during
                the day and providing light for safety at night.
              </p>
              <p className="text-gray-700">
                As the project evolved, Faith and her peers created multiple
                iterations, including light-up jackets and other wearable
                technology—all grounded in addressing real community concerns
                they identified themselves.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-purple-100 p-4 rounded-lg">
                <h5 className="font-semibold text-purple-900 mb-2">
                  Engineering Principles Applied:
                </h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Solar energy collection and storage</li>
                  <li>• Electrical circuits for LED lighting</li>
                  <li>• Material selection for wearability</li>
                  <li>• Iterative design and prototyping</li>
                  <li>• User-centered design thinking</li>
                </ul>
              </div>
              <div className="bg-pink-100 p-4 rounded-lg">
                <h5 className="font-semibold text-pink-900 mb-2">
                  Knowledge Drawn From:
                </h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Embodied knowledge of neighborhood conditions</li>
                  <li>• Understanding of community safety concerns</li>
                  <li>• Fashion and aesthetic sensibilities</li>
                  <li>• Practical knowledge of daily routines</li>
                  <li>• Peer collaboration and feedback</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <p className="font-semibold text-yellow-900 mb-2">
                Why This Exemplifies Critically Engaging Engineering in Place:
              </p>
              <p className="text-gray-700 text-sm">
                Faith's project <strong>challenged the narrative</strong> that
                engineering problems come from textbooks. It{' '}
                <strong>reimagined engineering</strong> as emerging from youth's
                lived experiences in their communities. And it{' '}
                <strong>transformed STEM territory</strong> by showing that
                legitimate engineering design can be youth-authored, community-focused,
                and aesthetically expressive (not just functional).
              </p>
            </div>
          </Card>

          <ReflectionPrompt
            id="faith-hat-reflection"
            prompt="How might you create space in your classroom for youth-identified engineering challenges like Faith's Fancy Hat? What structures or practices would need to change from traditional engineering curriculum?"
          />
        </Section>

        <Section title="Youth-Led Project: Christopher's Anti-Bullying App" icon={<Smartphone />}>
          <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-900 mb-2">
                  Christopher's Anti-Bullying App
                </h3>
                <p className="text-gray-700 italic">
                  Digital engineering design rooted in community concerns
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-5 mb-4">
              <h4 className="font-bold text-gray-800 mb-3">The Story:</h4>
              <p className="text-gray-700 mb-3">
                Christopher, another youth participant at the community center,
                identified <strong>bullying</strong> as a significant concern in
                his community and school. Rather than accepting this as "just
                how things are," he used engineering design to address it.
              </p>
              <p className="text-gray-700 mb-3">
                Christopher designed <strong>a mobile app concept</strong> that
                would allow students to anonymously report bullying incidents,
                access support resources, and connect with trusted adults. His
                design process included:
              </p>
              <ul className="space-y-2 text-gray-700 text-sm mb-3">
                <li>
                  • Interviewing peers about their experiences with bullying
                </li>
                <li>• Researching existing anti-bullying resources</li>
                <li>
                  • Creating wireframes and prototypes for the app interface
                </li>
                <li>• Testing concepts with other youth for feedback</li>
                <li>
                  • Considering privacy and safety in the design
                </li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-blue-100 p-4 rounded-lg">
                <h5 className="font-semibold text-blue-900 mb-2">
                  Engineering & Design Skills:
                </h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• User experience (UX) design</li>
                  <li>• Problem definition and scoping</li>
                  <li>• Stakeholder analysis</li>
                  <li>• Prototyping and iteration</li>
                  <li>• Digital tool navigation</li>
                </ul>
              </div>
              <div className="bg-cyan-100 p-4 rounded-lg">
                <h5 className="font-semibold text-cyan-900 mb-2">
                  Community Knowledge:
                </h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Understanding of peer social dynamics</li>
                  <li>• Knowledge of when/where bullying occurs</li>
                  <li>• Insight into barriers to reporting</li>
                  <li>• Awareness of trust issues with adults</li>
                  <li>• Empathy from personal/witnessed experiences</li>
                </ul>
              </div>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-4">
              <p className="font-semibold text-green-900 mb-2">
                Place-Based Engineering in Action:
              </p>
              <p className="text-gray-700 text-sm">
                Christopher's app design wasn't a generic "practice" project—it
                addressed a real issue in his community. His expertise came from{' '}
                <strong>living in that community and experiencing its challenges</strong>.
                No textbook could have provided that level of authentic, embodied
                knowledge. This is engineering grounded in place.
              </p>
            </div>
          </Card>
        </Section>

        <Section title="The Case of AD: 12-Year-Old Engineering Journey" icon={<Lightbulb />}>
          <Card>
            <p className="text-gray-700 mb-4">
              AD, a 12-year-old youth from the Green Energy Futures program,
              exemplifies how sustained engagement with place-based engineering
              develops sophisticated design thinking over time.
            </p>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-5 rounded-lg mb-4">
              <h4 className="font-bold text-gray-800 mb-3">
                AD's Engineering Journey (Over Multiple Years):
              </h4>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      Y1
                    </div>
                    <p className="font-semibold text-gray-800">
                      Initial Engagement
                    </p>
                  </div>
                  <p className="text-sm text-gray-600">
                    AD began exploring how energy is used and wasted in his
                    neighborhood, making connections to family conversations about
                    utility bills.
                  </p>
                </div>

                <div className="bg-white p-4 rounded shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      Y2
                    </div>
                    <p className="font-semibold text-gray-800">
                      Community Investigation
                    </p>
                  </div>
                  <p className="text-sm text-gray-600">
                    AD conducted community ethnography, interviewing neighbors
                    about energy challenges and mapping energy infrastructure in
                    the area.
                  </p>
                </div>

                <div className="bg-white p-4 rounded shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      Y3
                    </div>
                    <p className="font-semibold text-gray-800">
                      Design & Iteration
                    </p>
                  </div>
                  <p className="text-sm text-gray-600">
                    AD designed solar-powered solutions for specific community
                    needs he'd identified, creating multiple prototypes and
                    refining based on community feedback.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <p className="font-semibold text-blue-900 mb-2">
                Onto-Epistemological Development:
              </p>
              <p className="text-gray-700 text-sm">
                Through this longitudinal engagement, AD didn't just learn
                engineering skills—he developed an <strong>engineering identity</strong>{' '}
                rooted in community care. He came to see himself as someone who
                uses engineering to address issues that matter to his neighbors
                and family. This is onto-epistemological development: becoming an
                engineer while developing engineering knowledge, both grounded in
                place.
              </p>
            </div>
          </Card>

          <ReflectionPrompt
            id="ad-journey-reflection"
            prompt="How might you support sustained, multi-year engagement with place-based engineering in a school setting? What structures would support students developing engineering identities connected to their communities?"
          />
        </Section>

        <Section title="Pedagogical Moves for Place-Based Engineering">
          <Card>
            <p className="text-gray-700 mb-4">
              How can preservice teachers facilitate critically engaging
              engineering in place? Here are key pedagogical moves:
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-primary-50 p-4 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">
                    Start with Community, Not Curriculum
                  </p>
                  <p className="text-sm text-gray-600">
                    Ask: "What issues matter in your community?" before
                    introducing engineering challenges. Let design problems emerge
                    from youth-identified concerns.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-secondary-50 p-4 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-secondary-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">
                    Support Community Ethnography
                  </p>
                  <p className="text-sm text-gray-600">
                    Help students investigate their communities systematically:
                    interview family members, observe local environments, document
                    community assets and challenges.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-accent-50 p-4 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-accent-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">
                    Honor Multiple Knowledge Systems
                  </p>
                  <p className="text-sm text-gray-600">
                    Explicitly value community wisdom, cultural practices, and
                    lived experience as legitimate knowledge for engineering
                    design—not just textbook principles.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">
                    Facilitate Reflection on Power and Narrative
                  </p>
                  <p className="text-sm text-gray-600">
                    Help students question: Whose voices are centered? What
                    stories are told about our community? How can engineering
                    challenge deficit narratives?
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-purple-50 p-4 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                  5
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">
                    Support Youth as Teachers
                  </p>
                  <p className="text-sm text-gray-600">
                    Create opportunities for youth to share their engineering work
                    with authentic audiences—families, community members, other
                    educators. Position youth as knowledge producers.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </Section>

        <Section title="Resources">
          <div className="space-y-3">
            <DownloadResource
              title="Critically Engaging Engineering in Place: Planning Guide"
              description="Step-by-step framework for implementing place-based engineering units"
              type="guide"
              filename="engineering-in-place-planning.pdf"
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
        </Section>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => markTabCompleted('engineering-place')}
            className="btn btn-primary text-lg px-8 py-3"
          >
            Mark This Section as Complete
          </button>
        </div>
      </motion.div>
    </div>
  );
};
