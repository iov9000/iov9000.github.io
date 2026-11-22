export const trainingDistributionNoteUrl = '/post/training-distribution-as-optimization-variable/';
const currentRole = 'Senior RL Research Engineer';

export const profile = {
  name: 'Ivan Ovinnikov',
  firstName: 'Ivan',
  lastName: 'Ovinnikov',
  role: currentRole,
  headline: 'Reinforcement learning and learning from demonstrations under distribution shift',
  subtitle:
    'I work on reinforcement learning and learning from demonstrations, with a focus on robustness under distribution shift, reward learning, and curriculum learning.',
  company: 'ANYbotics',
  location: 'Zürich, Switzerland',
  email: 'mailto:ivan.ovinnikov@gmail.com',
  summary:
    'Research on reinforcement learning, learning from demonstrations, curriculum learning, and robust learning under distribution shift.',
  about: [
    'My research spans imitation and reward learning, curriculum learning, environment design, and robust learning under distribution shift. I am also interested in active task selection and experimental design as tools for selecting informative training tasks and environments.',
  ],
  researchInterests: [
    {
      step: '01',
      title: 'Imitation and reward learning',
      question: 'How can demonstrations specify useful policies and objectives?',
      description: 'My PhD work studied causal invariance and optimal-transport objectives for learning rewards and policies from limited demonstrations under distribution shift.',
      tags: ['Imitation learning', 'Inverse RL', 'Causal invariance', 'Optimal transport'],
    },
    {
      step: '02',
      title: 'Curriculum learning and environment design',
      question: 'Where should the learner train next?',
      description: 'I use policy performance and observed failure modes to define targeted evaluation and curriculum scenarios across terrain, sensing, and dynamics shifts.',
      tags: ['Curriculum learning', 'Environment design', 'Reinforcement learning'],
    },
    {
      step: '03',
      title: 'Active task selection and experimental design',
      question: 'Which new task would most improve the policy under a fixed rollout budget?',
      description: 'Predictive Safety Curricula reallocates rollouts toward predicted failures within an existing curriculum. I am exploring how uncertainty and anticipated failure severity can guide an outer loop that selects tasks and generates new environments and curricula autonomously.',
      noteUrl: trainingDistributionNoteUrl,
      tags: ['Active task selection', 'Environment generation', 'Experimental design'],
    },
  ],
  socials: [
    { label: 'Email', icon: 'mail', url: 'mailto:ivan.ovinnikov@gmail.com' },
    { label: 'GitHub', icon: 'github', url: 'https://github.com/iov9000' },
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/ivan-ovinnikov-0b227593/' },
    { label: 'Google Scholar', icon: 'scholar', url: 'https://scholar.google.ch/citations?user=m8UKFekAAAAJ&hl=en' },
  ],
  interests: [
    'Learning objectives',
    'Training distributions',
    'Reinforcement learning',
    'Reward learning under distribution shift',
    'Robot learning and sim-to-real',
    'Robustness evaluation and failure analysis',
  ],
  education: [
    {
      degree: 'PhD Computer Science (ML/AI)',
      institution: 'ETH Zürich · Department of Computer Science',
      start: '2019-02-01',
      end: '2024-06-24',
      summary: 'Doctoral thesis: “Reinforcement learning from demonstrations: methods and applications in digital twin simulations.”',
      details: [
        'Developed methods for causally invariant reward learning and imitation learning from heterogeneous demonstrations.',
        'Built reinforcement learning environments and evaluation methods for arthroscopic surgical training.',
      ],
      thesisUrl: '/uploads/PhD_Thesis_IO.pdf',
      thesisPaper: null,
      url: 'https://www.research-collection.ethz.ch/handle/20.500.11850/708755',
    },
    {
      degree: 'MSc Electrical Engineering and Information Technology',
      institution: 'ETH Zürich · Department of Information Technology and Electrical Engineering',
      start: '2013-09-01',
      end: '2015-09-01',
      summary: 'Master thesis: “Semi-Supervised Learning using Canonically Correlated Convolutional Networks.”',
      details: [
        'Studied multiview semi-supervised learning in convolutional networks using canonical correlations from unlabeled data.',
      ],
      thesisPaper: {
        title: 'Semi-Supervised Learning with Correlated Convolutional Networks',
        year: 2016,
        coauthors: 'Brian McWilliams, Dmitry Laptev, and Joachim M. Buhmann',
        url: '/uploads/Semi-Supervised_Learning_with_Correlated_Convolutional_Networks.pdf',
      },
      url: null,
    },
    {
      degree: 'BSc Electrical Engineering',
      institution: 'ETH Zürich · Department of Information Technology and Electrical Engineering',
      start: '2009-09-01',
      end: '2012-09-01',
      summary: 'Control theory, embedded systems, and electrical engineering.',
      details: [],
      thesisPaper: null,
      url: null,
    },
  ],
  work: [
    {
      position: currentRole,
      company: 'ANYbotics AG',
      url: 'https://www.anybotics.com/',
      start: '2024-10-01',
      end: null,
      points: [
        'Led the development of Predictive Safety Curricula (PSC; arXiv preprint, 2026), using a distributional safety critic to adaptively allocate reinforcement-learning training experience toward conditions with elevated predicted risk.',
        'Evaluated PSC across controlled simulation, production training stacks, and physical robots; reduced shank-collision incidence by 63% relative to a learning-progress curriculum across three matched ANYmal-D training seeds.',
        'Developed and deployed reinforcement-learning locomotion policies for industrial quadrupeds, with GPU-scale simulation, multi-seed robustness studies, and sim-to-real evaluation.',
        'Secured and led a EuroHPC allocation of up to 50,000 H100 GPU-hours for RL robustness and curriculum-learning experiments.',
      ],
    },
    {
      position: 'Research Assistant',
      company: 'ETH Zürich · Institute of Machine Learning',
      url: null,
      start: '2019-02-01',
      end: '2024-06-24',
      points: [
        'Developed inverse-reinforcement-learning methods for causally invariant reward functions from heterogeneous demonstrations.',
        'Developed generalized sliced-Wasserstein distribution-matching objectives for imitation learning under dynamics variation.',
        'Built an RL benchmark for autonomous arthroscopic navigation and manipulation in simulation.',
        'Supported teaching in advanced machine learning, learning theory, and game theory.',
      ],
    },
    {
      position: 'Research Assistant',
      company: 'Disney Research',
      url: null,
      start: '2016-11-01',
      end: '2018-12-31',
      points: [
        'Extended sequence-to-sequence models with structured variational inference.',
        'Investigated hyperbolic Wasserstein autoencoders for hierarchical representations.',
      ],
    },
    {
      position: 'Electrical Engineer',
      company: 'Quartzteq GmbH',
      url: null,
      start: '2010-05-01',
      end: '2015-12-31',
      points: ['Developed energy-harvesting wireless sensor networks for monitoring electrical machines.'],
    },
  ],
  skills: [
    {
      group: 'ML / RL',
      items: ['PyTorch and JAX', 'Reinforcement learning', 'Imitation and reward learning', 'Curriculum design'],
    },
    {
      group: 'Robotics',
      items: ['Isaac Sim / Isaac Lab', 'MuJoCo', 'ROS', 'Sim-to-real experimentation'],
    },
    {
      group: 'Experiment systems',
      items: ['GPU training', 'Distributed experimentation', 'Reproducible evaluation', 'Slurm / HPC workflows'],
    },
  ],
  languages: ['Russian — native', 'English — C2', 'German — C2', 'French — C1', 'Italian — B2'],
} as const;
