import type { GlossaryTerm } from '../types';

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: 'Rightful Presence',
    definition: 'The recognition that youth from marginalized communities belong in STEM as they are, without having to conform to dominant cultural norms. It goes beyond inclusion to acknowledge that their ways of knowing and being are essential to science and engineering.',
  },
  {
    term: 'Critical Epistemologies of Place',
    definition: 'Knowledge that is embodied, connected to place, and emerges from relationships with the environment and community. This framework honors the wisdom that comes from living in and caring for specific places.',
  },
  {
    term: 'Counternarratives',
    definition: 'Stories and perspectives that challenge dominant narratives (master narratives) about who belongs in science and what counts as scientific knowledge. Youth counternarratives reveal how science education can marginalize certain communities.',
  },
  {
    term: 'Master Narratives',
    definition: 'Dominant stories that shape how we understand the world, often reinforcing power structures. In science education, master narratives might include "good students sit quietly" or "science is objective and culture-neutral."',
  },
  {
    term: 'Teaching Imaginaries',
    definition: 'The visions and beliefs that preservice teachers develop about what teaching should look like and who their students are. These imaginaries shape how teachers plan lessons and interact with youth.',
  },
  {
    term: 'Social Design Experiment',
    definition: 'A research methodology that organizes learning around transforming educational and social circumstances. It involves designing interventions while studying them in real-world contexts.',
  },
  {
    term: 'Youth-Participatory Action Research (YPAR)',
    definition: 'An approach where youth are positioned as co-researchers who investigate issues in their own communities and take action to create change. It centers youth knowledge and agency.',
  },
  {
    term: 'Epistemological Border-Crossing',
    definition: 'The process of navigating between different knowledge systems (e.g., community wisdom, cultural practices, disciplinary science). Youth from marginalized communities often engage in this regularly.',
  },
  {
    term: 'Syncretic Literacy',
    definition: 'The blending of multiple cultural and linguistic resources to create meaning. In science education, this might involve integrating home language, cultural practices, and scientific discourse.',
  },
  {
    term: 'Funds of Knowledge',
    definition: 'The cultural knowledge, skills, and practices that exist in students\' homes and communities. These are valuable resources for learning, not deficits to overcome.',
  },
  {
    term: 'Engineering for Sustainable Communities (EfSC)',
    definition: 'A framework that positions engineering design as a tool for addressing community-defined sustainability issues, integrating community ethnography with engineering practices.',
  },
  {
    term: 'Community Ethnography',
    definition: 'A systematic study of community culture, practices, and knowledge. In youth-centered education, it involves youth investigating their own communities to inform design projects.',
  },
  {
    term: 'Multimodal Case Studies',
    definition: 'Teaching resources created by youth that combine multiple forms of representation (video, images, text, artifacts) to share their learning and teach others.',
  },
  {
    term: 'Localizing Counternarratives',
    definition: 'The process of grounding engineering and science practices in local community contexts and wisdom, challenging dominant narratives about what engineering looks like.',
  },
];

export const getGlossaryTerm = (term: string): GlossaryTerm | undefined => {
  return glossaryTerms.find(
    (t) => t.term.toLowerCase() === term.toLowerCase()
  );
};
