import { GraphData, NodeType } from './types';

export const INITIAL_GRAPH_DATA: GraphData = {
  nodes: [
    // Core Themes
    { id: 'DawnOfEverything', label: 'The Dawn of Everything', type: NodeType.THEME, description: 'The book by Graeber & Wengrow challenging human history narratives.', val: 20 },
    { id: 'ThreeFreedoms', label: 'The Three Freedoms', type: NodeType.THEME, description: 'Move, Disobey, Create/Transform Social Ties.', val: 15 },
    { id: 'Schismogenesis', label: 'Schismogenesis', type: NodeType.CONCEPT, description: 'Defining oneself in opposition to neighbors.', val: 12 },
    { id: 'Seasonality', label: 'Seasonality', type: NodeType.CONCEPT, description: 'Societies changing structure based on seasons.', val: 12 },
    { id: 'MythOfStupidSavage', label: 'Myth of the Stupid Savage', type: NodeType.CONCEPT, description: 'Critique of the idea that early humans lacked political self-consciousness.', val: 10 },
    { id: 'Agriculture', label: 'Agriculture', type: NodeType.CONCEPT, description: 'Not a trap or a one-way street to statehood.', val: 10 },
    { id: 'TheState', label: 'The State', type: NodeType.CONCEPT, description: 'A convergence of sovereignty, bureaucracy, and charisma.', val: 12 },
    
    // Sites/Cultures
    { id: 'GobekliTepe', label: 'Göbekli Tepe', type: NodeType.SITE, description: 'Monumental architecture by hunter-gatherers.', val: 8 },
    { id: 'Catalhoyuk', label: 'Çatalhöyük', type: NodeType.SITE, description: 'Large settlement without centralized authority.', val: 8 },
    { id: 'Teotihuacan', label: 'Teotihuacan', type: NodeType.SITE, description: 'Transition from monumentality to social housing.', val: 8 },
    { id: 'Cahokia', label: 'Cahokia', type: NodeType.SITE, description: 'Rise and fall of a major North American city.', val: 8 },
    { id: 'Wendat', label: 'Wendat', type: NodeType.SITE, description: 'Indigenous critique of European society.', val: 8 },
    { id: 'Kandiaronk', label: 'Kandiaronk', type: NodeType.PERSON, description: 'Wendat philosopher/statesman.', val: 9 },
    
    // Concepts 2
    { id: 'Play', label: 'Play', type: NodeType.CONCEPT, description: 'Experimentation in social structures.', val: 7 },
    { id: 'Bureaucracy', label: 'Bureaucracy', type: NodeType.CONCEPT, description: 'Information management, not necessarily state control.', val: 7 },
    { id: 'Sovereignty', label: 'Sovereignty', type: NodeType.CONCEPT, description: 'Control over violence.', val: 7 },
    { id: 'PrivateProperty', label: 'Private Property', type: NodeType.CONCEPT, description: 'Sacred rights to objects.', val: 7 },
  ],
  links: [
    { source: 'DawnOfEverything', target: 'ThreeFreedoms', relation: 'Central Thesis' },
    { source: 'DawnOfEverything', target: 'Schismogenesis', relation: 'Key Mechanism' },
    { source: 'DawnOfEverything', target: 'Seasonality', relation: 'Key Mechanism' },
    { source: 'DawnOfEverything', target: 'MythOfStupidSavage', relation: 'Critiques' },
    
    { source: 'ThreeFreedoms', target: 'TheState', relation: 'Loss of' },
    { source: 'Schismogenesis', target: 'Wendat', relation: 'Example' },
    { source: 'Kandiaronk', target: 'Wendat', relation: 'Member of' },
    { source: 'Kandiaronk', target: 'DawnOfEverything', relation: 'Inspiration' },
    
    { source: 'Seasonality', target: 'GobekliTepe', relation: 'Possible explanation' },
    { source: 'Seasonality', target: 'Play', relation: 'Allows for' },
    
    { source: 'Teotihuacan', target: 'TheState', relation: 'Rejection of' },
    { source: 'Teotihuacan', target: 'Sovereignty', relation: 'Moved away from' },
    
    { source: 'Cahokia', target: 'TheState', relation: 'Temporary formation' },
    { source: 'Cahokia', target: 'Play', relation: 'Festivals' },
    
    { source: 'Agriculture', target: 'Catalhoyuk', relation: 'Practiced without State' },
    { source: 'Agriculture', target: 'Play', relation: 'Playful farming' },
    
    { source: 'TheState', target: 'Sovereignty', relation: 'Element 1' },
    { source: 'TheState', target: 'Bureaucracy', relation: 'Element 2' },
    { source: 'TheState', target: 'Schismogenesis', relation: 'Sometimes forms via' },
  ]
};

export const TIMELINE_EVENTS = [
  {
    year: '9500 BCE',
    site: 'Göbekli Tepe',
    description: 'Monumental stone pillars erected by hunter-gatherers, challenging the idea that large-scale organization requires agriculture.',
    theme: 'Monumentality before Farming'
  },
  {
    year: '7400 BCE',
    site: 'Çatalhöyük',
    description: 'A proto-city flourishing for over a millennium without central authority, palaces, or temples. Evidence of gender equality.',
    theme: 'Urbanism without State'
  },
  {
    year: '3000 BCE',
    site: 'Uruk',
    description: 'Often cited as the first state, but evidence suggests periods of assembly rule and internal political fluidity.',
    theme: 'Fluidity of Early States'
  },
  {
    year: '100 CE',
    site: 'Teotihuacan',
    description: 'A massive city that appears to have violently rejected elite rule (Temple of Quetzalcoatl) in favor of mass social housing.',
    theme: 'Social Revolution'
  },
  {
    year: '1050 CE',
    site: 'Cahokia',
    description: 'Explosive growth of a metropolis on the Mississippi. Its collapse led to a rejection of hierarchy in subsequent indigenous societies.',
    theme: 'The Great Refusal'
  },
  {
    year: '1690s CE',
    site: 'The Indigenous Critique',
    description: 'Kandiaronk and other indigenous thinkers critique European lack of freedom, influencing Enlightenment thought.',
    theme: 'Intellectual Origins'
  }
];
