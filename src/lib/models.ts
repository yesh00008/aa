export interface AIModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  useCase: string;
  keyFeatures: string[];
  parameters?: string;
  category: 'reasoning' | 'coding' | 'general' | 'multilingual' | 'research';
  availability: 'open-source' | 'api' | 'cloud';
  icon: string;
}

export const AI_MODELS: AIModel[] = [
  {
    id: 'deepseek-v3',
    name: 'DeepSeek V3',
    provider: 'DeepSeek',
    description: 'Advanced reasoning, context generation, and research tasks',
    useCase: 'Specialized for high-level reasoning and comprehension tasks. Performs well on tasks requiring understanding context and making logical inferences.',
    keyFeatures: [
      'Advanced reasoning capabilities',
      'Context generation',
      'Logical inference',
      'Research assistance'
    ],
    category: 'reasoning',
    availability: 'open-source',
    icon: '🧠'
  },
  {
    id: 'gpt-neox',
    name: 'GPT-NeoX',
    provider: 'EleutherAI',
    description: 'General-purpose NLP tasks, text generation, research assistance',
    useCase: 'Open-source with up to 20B+ parameters, highly capable in text generation and content creation.',
    keyFeatures: [
      '20B+ parameters',
      'Text generation',
      'Content creation',
      'Research assistance'
    ],
    parameters: '20B+',
    category: 'general',
    availability: 'open-source',
    icon: '🤖'
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    description: 'General-purpose NLP, content generation, coding assistance',
    useCase: 'Leading performance in NLP tasks, multi-turn conversation, and large context handling.',
    keyFeatures: [
      'Multi-turn conversation',
      'Large context handling',
      'Content generation',
      'Coding assistance'
    ],
    category: 'general',
    availability: 'api',
    icon: '⚡'
  },
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    description: 'Advanced conversational AI and reasoning',
    useCase: 'Most advanced model for research paper generation, content summarization, and complex reasoning.',
    keyFeatures: [
      'Advanced reasoning',
      'Research paper generation',
      'Content summarization',
      'Complex problem solving'
    ],
    category: 'reasoning',
    availability: 'api',
    icon: '🚀'
  },
  {
    id: 'codellama',
    name: 'CodeLlama',
    provider: 'Meta',
    description: 'Code generation, bug fixing, and code completion',
    useCase: 'Fine-tuned specifically for programming languages and software development tasks.',
    keyFeatures: [
      'Code generation',
      'Bug fixing',
      'Code completion',
      'Programming language support'
    ],
    parameters: '7B, 13B, 34B',
    category: 'coding',
    availability: 'open-source',
    icon: '💻'
  },
  {
    id: 'llama-2',
    name: 'LLaMA 2',
    provider: 'Meta',
    description: 'Research, summarization, context generation',
    useCase: 'Strong performance across NLP tasks with flexible model sizes.',
    keyFeatures: [
      'Multiple model sizes',
      'Research applications',
      'Context generation',
      'Summarization'
    ],
    parameters: '7B, 13B, 70B',
    category: 'general',
    availability: 'open-source',
    icon: '🦙'
  },
  {
    id: 'llama-3',
    name: 'LLaMA 3',
    provider: 'Meta',
    description: 'High-level research, text generation, content creation',
    useCase: 'Extended context window and strong performance on various NLP benchmarks.',
    keyFeatures: [
      'Extended context window',
      'Research capabilities',
      'Text generation',
      'Content creation'
    ],
    parameters: '8B, 70B',
    category: 'research',
    availability: 'open-source',
    icon: '🦙'
  },
  {
    id: 'falcon-180b',
    name: 'Falcon 180B',
    provider: 'TII',
    description: 'High-performance NLP and complex research tasks',
    useCase: 'Excellent performance across NLP benchmarks, handles large inputs with detailed output.',
    keyFeatures: [
      'High performance',
      'Large input handling',
      'Complex research',
      'Multi-turn dialogue'
    ],
    parameters: '180B',
    category: 'research',
    availability: 'open-source',
    icon: '🦅'
  },
  {
    id: 'mistral-7b',
    name: 'Mistral 7B',
    provider: 'Mistral AI',
    description: 'Efficient NLP tasks and instruction-following',
    useCase: 'Lightweight and fast, optimal for real-time applications.',
    keyFeatures: [
      'Lightweight and fast',
      'Instruction following',
      'Real-time performance',
      'Efficient inference'
    ],
    parameters: '7B',
    category: 'general',
    availability: 'open-source',
    icon: '🌪️'
  },
  {
    id: 'bloom',
    name: 'BLOOM',
    provider: 'BigScience',
    description: 'Multilingual support and large-scale text generation',
    useCase: 'High performance in multilingual NLP tasks with vast multilingual training data.',
    keyFeatures: [
      'Multilingual support',
      'Large-scale generation',
      'Cross-language tasks',
      'Global accessibility'
    ],
    parameters: '176B',
    category: 'multilingual',
    availability: 'open-source',
    icon: '🌸'
  },
  {
    id: 't5',
    name: 'T5',
    provider: 'Google',
    description: 'Research, question answering, summarization',
    useCase: 'Pre-trained on multiple text-based tasks, highly versatile for text transformation.',
    keyFeatures: [
      'Text-to-text framework',
      'Question answering',
      'Summarization',
      'Versatile tasks'
    ],
    parameters: '220M, 770M, 3B, 11B',
    category: 'research',
    availability: 'open-source',
    icon: '🔬'
  },
  {
    id: 'palm',
    name: 'PaLM',
    provider: 'Google',
    description: 'High-end research and reasoning tasks',
    useCase: 'Excellent for research-focused applications with complex multi-step reasoning.',
    keyFeatures: [
      'Multi-step reasoning',
      'Research focus',
      'Contextual understanding',
      'Complex problem solving'
    ],
    parameters: '540B',
    category: 'reasoning',
    availability: 'cloud',
    icon: '🌴'
  },
  {
    id: 'mpt-30b',
    name: 'MPT-30B',
    provider: 'MosaicML',
    description: 'Business applications and knowledge extraction',
    useCase: 'High performance for general-purpose NLP, optimized for business-scale applications.',
    keyFeatures: [
      'Business optimization',
      'Knowledge extraction',
      'Enterprise scale',
      'Commercial use'
    ],
    parameters: '30B',
    category: 'general',
    availability: 'open-source',
    icon: '🏢'
  },
  {
    id: 'qwen-1.5',
    name: 'Qwen 1.5',
    provider: 'Alibaba',
    description: 'Multilingual content generation and research',
    useCase: 'Optimized for handling multilingual input and generating output in various languages.',
    keyFeatures: [
      'Multilingual support',
      'Content generation',
      'Cross-language tasks',
      'Research applications'
    ],
    parameters: '0.5B, 1.8B, 4B, 7B, 14B, 72B',
    category: 'multilingual',
    availability: 'open-source',
    icon: '🌏'
  },
  {
    id: 'rag',
    name: 'RAG',
    provider: 'Various',
    description: 'Knowledge retrieval and generation tasks',
    useCase: 'Combines retrieval with generation for accurate and context-aware output.',
    keyFeatures: [
      'Knowledge retrieval',
      'Context awareness',
      'Fact-based generation',
      'External data integration'
    ],
    category: 'research',
    availability: 'open-source',
    icon: '📚'
  },
  {
    id: 'glam',
    name: 'GLaM',
    provider: 'Google',
    description: 'Context generation and fact-based tasks',
    useCase: 'Excels in understanding large datasets and providing accurate outputs.',
    keyFeatures: [
      'Large dataset understanding',
      'Accurate outputs',
      'Context generation',
      'Data-driven applications'
    ],
    parameters: '1.2T (sparse)',
    category: 'research',
    availability: 'cloud',
    icon: '✨'
  }
];

export const getModelsByCategory = (category: AIModel['category']) => {
  return AI_MODELS.filter(model => model.category === category);
};

export const getModelById = (id: string) => {
  return AI_MODELS.find(model => model.id === id);
};

export const getAvailableModels = () => {
  return AI_MODELS.filter(model => 
    model.availability === 'open-source' || model.availability === 'api'
  );
};