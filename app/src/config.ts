import { asset } from "@/lib/utils";

export interface SiteConfig {
  language: string;
  brandName: string;
  copyright: string;
}

export interface NavigationConfig {
  infoLinkLabel: string;
}

export interface ContactEntry {
  label: string;
  value: string;
  href?: string;
}

export interface InfoPageConfig {
  backLinkLabel: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  contactLabel: string;
  contactEntries: ContactEntry[];
}

export interface OverlayConfig {
  frameDetailLabel: string;
  fileLabel: string;
  seriesLabel: string;
  closeLabel: string;
}

export interface ImageItem {
  src: string;
  category: string;
  title: string;
  description: string;
}

export interface GalleryConfig {
  images: ImageItem[];
}

export interface VideoProject {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  duration: string;
  role: string;
  thumbnail: string;
  videoSrc?: string;
  description: string;
  isThesis?: boolean;
}

export interface ResearchPaper {
  id: string;
  index: string;
  title: string;
  year: string;
  focusArea: string;
  status: string;
  abstract: string;
  methodology: string;
}

// ─── Site Config ───
export const siteConfig: SiteConfig = {
  language: "en",
  brandName: "Liu Hongkun",
  copyright: "© 2025 Liu Hongkun",
};

// ─── Navigation Config ───
export const navigationConfig: NavigationConfig = {
  infoLinkLabel: "Info",
};

// ─── Info Page Config ───
export const infoPageConfig: InfoPageConfig = {
  backLinkLabel: "Back",
  eyebrow: "About — Communication Studies Graduate",
  title: "I document stories that move between silence and speech.",
  paragraphs: [
    "I am a fresh graduate of Communication Studies from Singapore, trained in the spaces where media theory meets practice. My work sits at the intersection of documentary filmmaking, visual ethnography, and media research — always asking how stories travel, who gets to tell them, and what changes when they are heard.",
    "My thesis documentary, \"Unsent,\" began with a simple question: what do we communicate when words fail? Over eight months, I followed three individuals across Singapore who navigate grief, migration, and identity through non-verbal channels — letters never posted, meals shared in silence, photographs kept but never displayed. The film became both an academic inquiry and a personal reckoning with the limits of language.",
    "Beyond the camera, I research how digital platforms reshape public discourse in Southeast Asia. My academic work has been presented at the Asian Communication Research Conference, and my photography has been exhibited at the National Library Board's Platform.E exhibition. I am currently seeking opportunities in documentary production, media research, and communications strategy.",
  ],
  contactLabel: "Contact",
  contactEntries: [
    { label: "Email", value: "hongkun.liu@email.com", href: "mailto:hongkun.liu@email.com" },
    { label: "Instagram", value: "@liuhongkun.stills", href: "https://instagram.com/liuhongkun.stills" },
    { label: "Vimeo", value: "vimeo.com/liuhongkun", href: "https://vimeo.com/liuhongkun" },
    { label: "LinkedIn", value: "linkedin.com/in/liuhongkun", href: "https://linkedin.com/in/liuhongkun" },
    { label: "Location", value: "Singapore" },
  ],
};

// ─── Overlay Config ───
export const overlayConfig: OverlayConfig = {
  frameDetailLabel: "Frame Detail",
  fileLabel: "File",
  seriesLabel: "Series",
  closeLabel: "Close",
};

// ─── Gallery Config ───
export const galleryConfig: GalleryConfig = {
  images: [
    {
      src: asset("/images/photo-vortex-01.jpg"),
      category: "Architecture",
      title: "Concrete Archives — No. 01",
      description: "Brutalist HDB towers in Toa Payoh, shot during the monsoon transition. These structures hold decades of Singaporean memory in their repetitive geometries — every window a different life, every corridor a shared story.",
    },
    {
      src: asset("/images/photo-vortex-02.jpg"),
      category: "Still Life",
      title: "The Apparatus — No. 01",
      description: "A vintage twin-lens reflex camera, inherited from my grandfather. The object that first taught me that looking is a form of listening — that every photograph is a conversation between the one who frames and the one who is framed.",
    },
    {
      src: asset("/images/photo-vortex-03.jpg"),
      category: "Documentary",
      title: "Transit — No. 01",
      description: "The evening rush at City Hall MRT. I stood on the same platform for three hours, watching the choreography of commuters blur into abstraction. A meditation on collective solitude in urban Singapore.",
    },
    {
      src: asset("/images/photo-vortex-04.jpg"),
      category: "Nocturne",
      title: "Under the Lamp — No. 01",
      description: "A solitary figure waits in the rain on Balestier Road. Shot at 2 AM during the filming of \"Unsent.\" This frame never made the final cut, but it captures the film's essential question: what do we carry when no one is watching?",
    },
    {
      src: asset("/images/photo-vortex-05.jpg"),
      category: "Macro",
      title: "Text as Texture — No. 01",
      description: "Extreme close-up of newsprint from The Straits Times archives. The physicality of printed language — ink pressed into fiber, words as tactile objects in an era of digital ephemerality.",
    },
    {
      src: asset("/images/photo-vortex-06.jpg"),
      category: "Urban",
      title: "Neon Reflections — No. 01",
      description: "Geylang after the rain. The wet pavement becomes a mirror, doubling the city into something both real and imagined. A study in how urban environments communicate through light, reflection, and surface.",
    },
    {
      src: asset("/images/photo-vortex-07.jpg"),
      category: "Interior",
      title: "The Empty Lecture — No. 01",
      description: "A classroom in the Faculty of Arts and Social Sciences, NUS. Shot during the semester break, when the silence of an empty lecture hall speaks louder than any seminar. Light enters the way memory does — in angled, partial shafts.",
    },
    {
      src: asset("/images/photo-vortex-08.jpg"),
      category: "Still Life",
      title: "Signal to Noise — No. 01",
      description: "Analog recording equipment at the National Archives of Singapore. These machines once carried the voices of a nation forming itself. Now they sit in silence, their VU meters frozen, waiting for an operator who may never return.",
    },
  ],
};

// ─── Video Projects Config ───
export const videoProjects: VideoProject[] = [
  {
    id: "unsent",
    title: "Unsent",
    subtitle: "Thesis Documentary",
    year: "2025",
    duration: "28 min",
    role: "Director / Cinematographer / Editor",
    thumbnail: asset("/images/video-thumb-01.jpg"),
    videoSrc: asset("/videos/thesis-documentary.mp4"),
    description: "What do we communicate when words fail? \"Unsent\" follows three individuals across Singapore who navigate grief, migration, and identity through non-verbal channels — letters never posted, meals shared in silence, photographs kept but never displayed. Shot over eight months on 16mm and digital, the film weaves observational documentary with intimate portraiture to ask: in a city that speaks so loudly, what stories remain unheard?",
    isThesis: true,
  },
  {
    id: "hawker-chronicles",
    title: "Hawker Chronicles",
    subtitle: "Short Documentary",
    year: "2024",
    duration: "12 min",
    role: "Director / Producer",
    thumbnail: asset("/images/video-thumb-02.jpg"),
    description: "An observational portrait of three second-generation hawkers in Singapore struggling to preserve their parents' culinary legacy amid rising rents and changing tastes. Filmed entirely during the predawn hours when the markets come alive, \"Hawker Chronicles\" is a love letter to the unsung communicators of Singaporean culture — those who speak through food, gesture, and the rhythm of daily preparation.",
  },
  {
    id: "paper-trails",
    title: "Paper Trails",
    subtitle: "Experimental Short",
    year: "2024",
    duration: "8 min",
    role: "Director / Editor / Sound Design",
    thumbnail: asset("/images/video-thumb-03.jpg"),
    description: "An experimental exploration of handwritten correspondence in the digital age. \"Paper Trails\" collects letters, postcards, and diary entries from strangers across Southeast Asia, transforming private epistolary moments into a collective meditation on slowness, intimacy, and the physical weight of words. The film uses photochemical manipulation and optical printing to make the paper itself a protagonist.",
  },
];

// ─── Research Papers Config ───
export const researchPapers: ResearchPaper[] = [
  {
    id: "rp-01",
    index: "01",
    title: "Unsent Letters: Non-Verbal Communication as Grief Work in Singaporean Chinese Families",
    year: "2025",
    focusArea: "Interpersonal Communication",
    status: "Published",
    abstract: "This ethnographic study examines how Singaporean Chinese families employ non-verbal communication strategies — unsent letters, shared meals, silent photographs — as mechanisms for processing grief within contexts where emotional verbalization is culturally discouraged. Drawing on twelve months of participant observation and semi-structured interviews with fifteen families, the study proposes a framework of \"tacit grief work\" that expands existing models of bereavement communication beyond verbal expression. Findings suggest that non-verbal channels serve not as deficiencies in communication but as culturally situated alternatives that carry distinct emotional affordances.",
    methodology: "Ethnography, Semi-structured Interviews, Visual Analysis",
  },
  {
    id: "rp-02",
    index: "02",
    title: "Platform Vernaculars: How TikTok Reshapes Political Discourse Among Young Singaporeans",
    year: "2024",
    focusArea: "Digital Media & Politics",
    status: "Presented",
    abstract: "An analysis of how Singaporean youth aged 18–25 engage with political content on TikTok, examining the emergence of platform-specific vernaculars that blend local Singlish expressions, meme formats, and visual editing conventions. Through computational analysis of 10,000 videos and focus groups with thirty participants, this paper argues that TikTok has created a distinct \"platform vernacular\" that enables political participation outside traditional broadcast frameworks, raising questions about the boundaries of public discourse in regulated media environments.",
    methodology: "Computational Text Analysis, Focus Groups, Platform Ethnography",
  },
  {
    id: "rp-03",
    index: "03",
    title: "The Hawker as Storyteller: Food Communication and Cultural Memory in Singapore",
    year: "2024",
    focusArea: "Cultural Communication",
    status: "Published",
    abstract: "This study investigates Singapore's hawker culture as a form of embodied cultural communication. Through interviews with twenty-five hawkers and documentary observation across twelve hawker centres, the paper examines how recipes, preparation techniques, and customer interactions function as narrative practices that transmit cultural memory across generations. The study contributes to food communication scholarship by proposing the concept of \"culinary narration\" — the ways in which food preparation and service constitute an ongoing, performative act of storytelling that sustains collective identity.",
    methodology: "Participant Observation, In-depth Interviews, Documentary Filmmaking",
  },
  {
    id: "rp-04",
    index: "04",
    title: "Silence in the Seminar: Power Dynamics and Non-Participation in Singaporean Higher Education",
    year: "2023",
    focusArea: "Communication Education",
    status: "Published",
    abstract: "A mixed-methods examination of classroom silence among Singaporean university students, challenging deficit-oriented interpretations that frame non-participation as a lack of engagement. Survey data from 400 students across three universities, combined with classroom observations and follow-up interviews, reveals that silence functions as a complex communicative strategy shaped by Confucian educational heritage, English-language anxiety, and awareness of racialized classroom dynamics. The paper proposes pedagogical approaches that validate silence as a legitimate mode of academic engagement.",
    methodology: "Survey Research, Classroom Observation, Thematic Analysis",
  },
  {
    id: "rp-05",
    index: "05",
    title: "Archive Fever: The Politics of Remembering and Forgetting in Singapore's National Media Archive",
    year: "2023",
    focusArea: "Media History",
    status: "Working Paper",
    abstract: "This critical examination of Singapore's National Archives media collection analyzes how state-sponsored audiovisual preservation practices construct particular narratives of national history while marginalizing alternative voices. Through archival research and interviews with archivists, the paper interrogates the politics of selection, cataloging conventions, and access policies that determine which media artifacts become \"national memory\" and which are consigned to institutional obscurity. The study draws on Derrida's concept of \"archive fever\" to theorize the affective dimensions of media preservation in postcolonial contexts.",
    methodology: "Archival Research, Critical Discourse Analysis, Expert Interviews",
  },
];
