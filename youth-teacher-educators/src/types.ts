export interface TabProgress {
  visited: boolean;
  completed: boolean;
  bookmark: boolean;
}

export interface UserProgress {
  tabs: {
    [key: string]: TabProgress;
  };
  reflections: {
    [key: string]: string;
  };
  downloads: string[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface InteractiveScenario {
  id: string;
  title: string;
  description: string;
  options: ScenarioOption[];
}

export interface ScenarioOption {
  text: string;
  feedback: string;
  isRecommended: boolean;
}

export interface Resource {
  title: string;
  description: string;
  type: 'pdf' | 'template' | 'guide';
  downloadUrl?: string;
}
