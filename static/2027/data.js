// Edit this file to update people, dates and the program. Nothing here needs a build step.
// Photos: put a square image in static/2027/img/ and set photo to its path. Without one, initials are shown.

const MILESTONES = [ // end = last moment of the day, Anywhere on Earth (UTC-12)
  { date: "Jan 15", end: "2027-01-16T12:00:00Z", what: "Submissions open", track: "Both tracks" },
  { date: "Mar 1", end: "2027-03-02T12:00:00Z", what: "Full papers due", track: "Archival" },
  { date: "Mar 22", end: "2027-03-23T12:00:00Z", what: "Full-paper decisions", track: "Archival" },
  { date: "Apr 12", end: "2027-04-13T12:00:00Z", what: "Short papers due", track: "Non-archival" },
  { date: "Apr 30", end: "2027-05-01T12:00:00Z", what: "Short-paper decisions", track: "Non-archival" },
  { date: "Jun 20 or 21", end: "2027-06-22T12:00:00Z", what: "Workshop day", track: "Seattle" },
];

const TOPICS = [
  ["Physical understanding from observations", "Contact, friction, forces, joint moments, balance, effort and latent physical properties from video, RGB-D, IMUs and multimodal data, with uncertainty and additional sensing."],
  ["Bodies and physical interactions", "Musculoskeletal and soft-tissue models; human–object, hand–object and human–human interaction; grounded avatars and faces; garments, footwear, wearables and exoskeletons."],
  ["Motion generation and world models", "Language- and scene-conditioned behavior, contact-rich motion, prediction under changing loads and environments, and learned, simulated or hybrid models of action consequences."],
  ["Learning across embodiments", "Visual imitation, motion retargeting, humanoid control and human–robot collaboration, and how reconstruction error and synthetic-data quality affect execution."],
  ["Agentic reasoning with physical tools", "Planning with human observations; perception, simulation and biomechanical analysis as tools; digital twins; active observation and feedback-driven adaptation."],
  ["Evaluation and applications", "Benchmarks linking perception, mechanics and task outcomes; sim-to-real validity; assistive robotics, sports, rehabilitation, ergonomics and XR."],
];

const SPEAKERS = [
  { name: "Angjoo Kanazawa", role: "Associate Professor", aff: "UC Berkeley", url: "https://people.eecs.berkeley.edu/~kanazawa/", photo: "static/2027/img/angjoo-kanazawa.jpg",
    title: "TBA", bio: "Studies humans and the dynamic 3D world. VideoMimic and PRISM connect observed and generated human interactions with contextual humanoid behavior." },
  { name: "Hanbyul Joo", role: "Associate Professor", aff: "Seoul National University", url: "https://jhugestar.github.io/", photo: "static/2027/img/hanbyul-joo.jpg",
    title: "TBA", bio: "A creator of the Panoptic Studio. Studies human motion in relation to hands, objects and scenes, including physically grounded hand tracking." },
  { name: "Umar Iqbal", role: "Senior Research Manager", aff: "NVIDIA", url: "https://research.nvidia.com/labs/dair/author/umar-iqbal", photo: "static/2027/img/umar-iqbal.jpg",
    title: "TBA", bio: "Leads the Data-Driven AI for Robotics team. Work spans PoseTrack, 3D hand estimation, motion generation and whole-body humanoid control with SONIC." },
  { name: "Georgios Pavlakos", role: "Assistant Professor", aff: "UT Austin", url: "https://geopavlakos.github.io/", photo: "static/2027/img/georgios-pavlakos.jpg",
    title: "TBA", bio: "Studies human reconstruction, motion and human–object interaction. RePHO reproduces observed interactions in a physics simulator." },
];

const PROGRAM = [ // [start, end, type, title, detail]
  ["08:30", "08:40", "Opening", "Opening remarks and workshop questions", ""],
  ["08:40", "09:10", "Invited talk", "Angjoo Kanazawa", "Talk title: TBA"],
  ["09:10", "09:40", "Invited talk", "Hanbyul Joo", "Talk title: TBA"],
  ["09:40", "09:55", "Break", "Coffee break", ""],
  ["09:55", "10:25", "Invited talk", "Umar Iqbal", "Talk title: TBA"],
  ["10:25", "10:55", "Invited talk", "Georgios Pavlakos", "Talk title: TBA"],
  ["10:55", "11:25", "Papers", "Contributed-paper spotlights", "About six five-minute talks, with questions"],
  ["11:25", "11:55", "Panel", "When can an agent trust its model of a human?", "Moderated discussion, audience questions, research priorities"],
  ["11:55", "12:00", "Closing", "Closing remarks and paper awards", ""],
  ["12:00", "12:45", "Papers", "Posters and informal discussion", "All accepted papers"],
];

const LEADS = [
  { name: "Feng Liu", role: "Assistant Professor", aff: "Drexel University", url: "https://liufeng2915.github.io", photo: "static/2027/img/feng-liu.jpg" },
  { name: "Youngjoong Kwon", role: "Assistant Professor", aff: "Emory University", url: "https://youngjoongunc.github.io", photo: "static/2027/img/youngjoong-kwon.jpg" },
  { name: "Cheng Zhang", role: "Assistant Professor", aff: "Texas A&M University", url: "https://czhang0528.github.io", photo: "static/2027/img/cheng-zhang.jpg" },
  { name: "Chaitanya Patel", role: "PhD student", aff: "Stanford University", url: "https://chaitanya100100.github.io/", photo: "static/2027/img/chaitanya-patel.jpg" },
];
const COORGANIZERS = [
  { name: "Bowen Wen", role: "Senior Research Scientist", aff: "NVIDIA", url: "https://research.nvidia.com/labs/lpr/author/bowen-wen", photo: "static/2027/img/bowen-wen.jpg" },
  { name: "Yufei Ye", role: "Research Scientist", aff: "NVIDIA", url: "https://research.nvidia.com/labs/dair/author/yufei-ye", photo: "static/2027/img/yufei-ye.jpg" },
  { name: "Zijun Cui", role: "Assistant Professor", aff: "Michigan State University", url: "https://zijunjkl.github.io/", photo: "static/2027/img/zijun-cui.jpg" },
  { name: "Yu Kong", role: "Assistant Professor", aff: "Michigan State University", url: "https://www.egr.msu.edu/~yukong/", photo: "static/2027/img/yu-kong.jpg" },
  { name: "Thabo Beeler", role: "Research Director", aff: "Google", url: "https://thabobeeler.com", photo: "static/2027/img/thabo-beeler.jpg" },
  { name: "Jun Liu", role: "Professor", aff: "Lancaster University", url: "https://wp.lancs.ac.uk/vl/", photo: "static/2027/img/jun-liu.jpg" },
  { name: "Xiaoming Liu", role: "Distinguished Professor", aff: "UNC Chapel Hill", url: "https://www.cse.msu.edu/~liuxm/index2.html", photo: "static/2027/img/xiaoming-liu.jpg" },
  { name: "Fernando De la Torre", role: "Research Professor", aff: "Carnegie Mellon University", url: "https://www.cs.cmu.edu/~ftorre/", photo: "static/2027/img/fernando-de-la-torre.jpg" },
];

const KEYNOTES_2026 = [
  { name: "Ehsan Adeli", aff: "Stanford University", url: "http://stanford.edu/~eadeli/", photo: "static/2027/img/ehsan-adeli.jpg" },
  { name: "Dima Damen", aff: "University of Bristol and Google DeepMind", url: "http://dimadamen.github.io", photo: "static/2027/img/dima-damen.jpg" },
  { name: "Xin (Shane) Li", aff: "Texas A&M University", url: "https://people.tamu.edu/~xinli/", photo: "static/2027/img/xin-li.jpg" },
  { name: "Christian Theobalt", aff: "MPI for Informatics", url: "https://people.mpi-inf.mpg.de/~theobalt/", photo: "static/2027/img/christian-theobalt.jpg" },
  { name: "Jiajun Wu", aff: "Stanford University", url: "https://jiajunwu.com", photo: "static/2027/img/jiajun-wu.jpg" },
];

const PAPERS_2026 = [ // [title, authors, pdf link or "", spotlight]
  ["Generative Action Tell-Tales: Assessing Human Motion in Synthesized Videos", "Xavier Thomas et al.", "https://drive.google.com/file/d/1YlvdBGQG2usuhlM5CiXVHLkSX_5tP4WH/view", true],
  ["Disentangled Body-Anchored Gaussians for Controllable Multi-Layered Avatars", "Daniel Eskandar et al.", "https://openaccess.thecvf.com/content/CVPR2026W/PhysHuman/papers/Eskandar_DAMA_Disentangled_Body-Anchored_Gaussians_for_Controllable_Multi-Layered_Avatars_CVPRW_2026_paper.pdf", true],
  ["Human Interaction-Aware 3D Reconstruction from a Single Image", "Gwanghyun Kim et al.", "https://drive.google.com/file/d/1RVbAU6vAlJmtprrj6f42_JYUu_ezBkZs/view", true],
  ["Physically Plausible Human-Object Interaction Generation via Attribute Classifier Guidance", "Kengo Ikeuchi et al.", "https://drive.google.com/file/d/1u46orvjZj2ySK3rUJKAzSLE21R1NxdxF/view", true],
  ["MMHOI: Modeling Complex 3D Multi-Human Multi-Object Interactions", "Kaen Kogashi et al.", "https://drive.google.com/file/d/1xewYoiJP3FIXLdbecjyQ-jOpbbXMr0iI/view", true],
  ["Rethinking Graph Convolution for 2D-to-3D Hand Pose Lifting", "Chanyoung Kim et al.", "https://drive.google.com/file/d/1-v0VUVOgEGc4L3r4Fshygtf3oG9TSwhV/view", true],
  ["Half-Physics: Enabling Kinematic 3D Humans with Physical Interactions", "Li Siyao et al.", "https://drive.google.com/file/d/1JgaNee7sjagAEfXq4VVK6OigUR-dNeuH/view", true],
  ["Beyond Motion Patterns: An Empirical Study of Physical Forces for Human Motion Understanding", "Anh Dao et al.", "https://openaccess.thecvf.com/content/CVPR2026W/PhysHuman/papers/Dao_Beyond_Motion_Patterns_An_Empirical_Study_of_Physical_Forces_for_CVPRW_2026_paper.pdf", false],
  ["Causal Biomechanical Dependencies for Physically Consistent Locomotion Forecasting", "Hui-Yun Deng et al.", "https://drive.google.com/file/d/1g5PY3uyGUC0XY_0QoRRwURhsVst_4wvG/view", false],
  ["Gesture-Aware Pretraining and Token Fusion for 3D Hand Pose Estimation", "Rui Hong et al.", "https://drive.google.com/file/d/1o7_xtWMYU_2gpmdhjqwZOLwY4JAStwKa/view", false],
  ["GeomHair: Reconstruction of Hair Strands from Colorless 3D Scans", "Rachmadio Noval Lazuardi et al.", "https://openaccess.thecvf.com/content/CVPR2026W/PhysHuman/papers/Lazuardi_GeomHair_Reconstruction_of_Hair_Strands_from_Colorless_3D_Scans_CVPRW_2026_paper.pdf", false],
  ["Beyond MPJPE: A Physics-Based Audit of Monocular 3D Human Pose Estimation", "Mujtaba Hasan", "", false],
  ["How Noisy Poses Break Inverse Dynamics: Analysis and Mitigation for Video-Based Joint Torque Estimation", "Donghyun Kim et al.", "", false],
  ["Vid2Haircut: 3D Strand-Based Hairstyle Reconstruction from Video", "Fatma Ben Ayed et al.", "https://drive.google.com/file/d/1XYexKqp0iYyln29M_j_ADVa2LdiOqoVr/view", false],
  ["From 3D Pose to Prose: Biomechanics-Grounded Vision–Language Coaching", "Yuyang Ji et al.", "https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_From_3D_Pose_to_Prose_Biomechanics-Grounded_Vision-Language_Coaching_CVPR_2026_paper.pdf", false],
  ["PhysMamba: Selective State Space Models as Learned Articulated Body Simulators", "Haochuan Zhang", "https://drive.google.com/file/d/1tU1UdaxpQrPiuyMlEWvxmOFlCbIcSMHB/view", false],
  ["VideoRun2D Demo: Markerless Body Pose Tracking for Biomechanical Analysis of Running", "Luis Felipe Gomez Gomez et al.", "", false],
  ["Rethinking Diffusion for Generating Text-Based Hand-Object Interaction", "Ananya Bal et al.", "https://drive.google.com/file/d/1aI8JeP5md6kvS4TWGWkwW8EkFbEGdNQf/view", false],
  ["Better Rigs, Not Bigger Networks: A Body Model Ablation for Gaussian Avatars", "Derek Austin", "https://drive.google.com/file/d/1OB-Ea-KxRUOxrBmOu5E9fwTtXj6i-UwN/view", false],
  ["Footwear as a Challenging Case for Gaussian-based Surface Reconstruction under Sparse Turntable Captures", "Shengjie Xia et al.", "", false],
];
