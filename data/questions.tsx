import {
    GraduationCap,
    School,
    BriefcaseBusiness,
    RefreshCw,
    Palette,
    Code2,
    TrendingUp,
    ChartColumn,
    Puzzle,
    Lightbulb,
    MessageCircle,
    Users,
    User,
    GitBranch,
    Zap,
    Brain,
    FlaskConical,
    Search,
    ListChecks,
    Bot,
    MonitorSmartphone,
    Rocket,
    Microscope,
    Flag,
    Compass,
    HeartHandshake,
    DollarSign,
    Sparkles,
    BookOpen,
    Laptop,
    PlayCircle,
    UsersRound,
    BadgeDollarSign,
    ShieldCheck,
    Building2,
    Globe,
    LaptopMinimal,
    UserRoundSearch,
    Wrench,
    Handshake,
    Play,
} from "lucide-react";

import { Question } from "@/types/assessment";

export const questions: Question[] = [
    {
        id: 1,

        category: "About You",

        question: "Which best describes your current stage?",

        description:
            "Choose the option that best represents where you are today.",

        type: "single-choice",

        options: [
            {
                id: "college",

                title: "College Student",

                description:
                    "I'm currently pursuing my undergraduate or postgraduate degree.",

                icon: <GraduationCap size={30} />,
            },

            {
                id: "high-school",

                title: "High School Student",

                description:
                    "I'm exploring careers and planning my future education.",

                icon: <School size={30} />,
            },

            {
                id: "graduate",

                title: "Recent Graduate",

                description:
                    "I've recently graduated and I'm looking for career opportunities.",

                icon: <BriefcaseBusiness size={30} />,
            },

            {
                id: "career-switch",

                title: "Career Switcher",

                description:
                    "I'm planning to transition into a different career path.",

                icon: <RefreshCw size={30} />,
            },
        ],
    },
    {
        id: 2,

        category: "Interests",

        question: "Which activity sounds most exciting to you?",

        description:
            "Choose the activity you'd genuinely enjoy spending time on.",

        type: "single-choice",

        options: [
            {
                id: "design",

                title: "Designing Experiences",

                description:
                    "Creating beautiful interfaces and improving user experiences.",

                icon: <Palette size={30} />,
            },

            {
                id: "software",

                title: "Building Software",

                description:
                    "Developing applications and solving technical problems.",

                icon: <Code2 size={30} />,
            },

            {
                id: "business",

                title: "Business & Strategy",

                description:
                    "Planning products, marketing, and business growth.",

                icon: <TrendingUp size={30} />,
            },

            {
                id: "research",

                title: "Research & Analysis",

                description:
                    "Finding insights using data and logical thinking.",

                icon: <ChartColumn size={30} />,
            },
        ],
    },
    {
        id: 3,

        category: "Strengths",

        question: "What do people usually appreciate you for?",

        description:
            "Choose the quality that best reflects your natural strengths.",

        type: "single-choice",

        options: [
            {
                id: "problem-solving",

                title: "Problem Solving",

                description:
                    "I enjoy analyzing challenges and finding practical solutions.",

                icon: <Puzzle size={30} />,
            },

            {
                id: "creative",

                title: "Creative Thinking",

                description:
                    "I enjoy generating ideas and approaching problems differently.",

                icon: <Lightbulb size={30} />,
            },

            {
                id: "communication",

                title: "Communication",

                description:
                    "I enjoy explaining ideas and collaborating with people.",

                icon: <MessageCircle size={30} />,
            },

            {
                id: "leadership",

                title: "Leadership",

                description:
                    "I naturally motivate others and enjoy taking initiative.",

                icon: <Users size={30} />,
            },
        ],
    },
    {
        id: 4,

        category: "Work Style",

        question: "What kind of work environment helps you do your best?",

        description:
            "Choose the environment where you feel the most productive.",

        type: "single-choice",

        options: [
            {
                id: "team",

                title: "Collaborative Team",

                description:
                    "I enjoy brainstorming and working closely with others.",

                icon: <Users size={30} />,
            },

            {
                id: "independent",

                title: "Independent Work",

                description:
                    "I prefer managing my own tasks with minimal supervision.",

                icon: <User size={30} />,
            },

            {
                id: "hybrid",

                title: "Balanced Approach",

                description:
                    "I enjoy teamwork but also value focused time alone.",

                icon: <GitBranch size={30} />,
            },

            {
                id: "fast-paced",

                title: "Fast-Paced Environment",

                description:
                    "I thrive in dynamic workplaces with constant challenges.",

                icon: <Zap size={30} />,
            },
        ],
    },
    {
        id: 5,

        category: "Problem Solving",

        question: "When faced with a new challenge, what's your first instinct?",

        description:
            "Choose the approach that feels most natural to you.",

        type: "single-choice",

        options: [
            {
                id: "analyze",

                title: "Analyze the Problem",

                description:
                    "I break the problem into smaller parts before taking action.",

                icon: <Brain size={30} />,
            },

            {
                id: "experiment",

                title: "Experiment & Explore",

                description:
                    "I test different ideas and learn through trial and error.",

                icon: <FlaskConical size={30} />,
            },

            {
                id: "research",

                title: "Research First",

                description:
                    "I gather information and learn from experts before starting.",

                icon: <Search size={30} />,
            },

            {
                id: "plan",

                title: "Create a Plan",

                description:
                    "I organize everything into clear steps before beginning.",

                icon: <ListChecks size={30} />,
            },
        ],
    },
    {
        id: 6,

        category: "Career Interests",

        question: "Which field would you be most excited to explore?",

        description:
            "Choose the area that genuinely sparks your curiosity.",

        type: "single-choice",

        options: [
            {
                id: "ai",

                title: "Artificial Intelligence",

                description:
                    "Building intelligent systems that solve real-world problems.",

                icon: <Bot size={30} />,
            },

            {
                id: "software",

                title: "Software Development",

                description:
                    "Creating applications, websites, and digital products.",

                icon: <MonitorSmartphone size={30} />,
            },

            {
                id: "entrepreneurship",

                title: "Business & Innovation",

                description:
                    "Building products, leading teams, and growing ideas.",

                icon: <Rocket size={30} />,
            },

            {
                id: "research",

                title: "Science & Research",

                description:
                    "Discovering new knowledge through analysis and experimentation.",

                icon: <Microscope size={30} />,
            },
        ],
    },
    {
        id: 7,

        category: "Leadership",

        question: "How do you usually contribute in a team?",

        description:
            "Choose the role that feels most natural to you.",

        type: "single-choice",

        options: [
            {
                id: "lead",

                title: "Lead the Team",

                description:
                    "I enjoy organizing people and guiding projects toward success.",

                icon: <Flag size={30} />,
            },

            {
                id: "collaborate",

                title: "Support & Collaborate",

                description:
                    "I enjoy working closely with others and contributing ideas.",

                icon: <HeartHandshake size={30} />,
            },

            {
                id: "expert",

                title: "Technical Expert",

                description:
                    "I prefer focusing on solving problems with my skills.",

                icon: <Sparkles size={30} />,
            },

            {
                id: "adapt",

                title: "Adapt to Any Role",

                description:
                    "I'm comfortable switching roles depending on the team's needs.",

                icon: <UsersRound size={30} />,
            },
        ],
    },
    {
        id: 8,

        category: "Career Goals",

        question: "What motivates you the most in your career?",

        description:
            "Choose the goal that's most important to you right now.",

        type: "single-choice",

        options: [
            {
                id: "impact",

                title: "Make an Impact",

                description:
                    "I want my work to improve people's lives and solve meaningful problems.",

                icon: <Sparkles size={30} />,
            },

            {
                id: "income",

                title: "Financial Growth",

                description:
                    "I'm motivated by strong career growth and earning potential.",

                icon: <DollarSign size={30} />,
            },

            {
                id: "innovation",

                title: "Build Something New",

                description:
                    "I want to create products, businesses, or innovative solutions.",

                icon: <Flag size={30} />,
            },

            {
                id: "balance",

                title: "Work-Life Balance",

                description:
                    "I value stability, flexibility, and a healthy lifestyle.",

                icon: <HeartHandshake size={30} />,
            },
        ],
    },
    {
        id: 9,

        category: "Learning Style",

        question: "How do you learn new skills most effectively?",

        description:
            "Choose the method that helps you understand concepts best.",

        type: "single-choice",

        options: [
            {
                id: "reading",

                title: "Reading & Research",

                description:
                    "I enjoy books, articles, and detailed explanations.",

                icon: <BookOpen size={30} />,
            },

            {
                id: "courses",

                title: "Online Courses",

                description:
                    "I prefer structured lessons with guided learning.",

                icon: <Laptop size={30} />,
            },

            {
                id: "hands-on",

                title: "Learning by Doing",

                description:
                    "I understand best through practice and real projects.",

                icon: <PlayCircle size={30} />,
            },

            {
                id: "mentors",

                title: "Learning with Others",

                description:
                    "I grow faster through collaboration, feedback, and mentorship.",

                icon: <UsersRound size={30} />,
            },
        ],
    },
    {
        id: 10,

        category: "Future Vision",

        question: "Where do you see yourself five years from now?",

        description:
            "Choose the future that excites you the most.",

        type: "single-choice",

        options: [
            {
                id: "specialist",

                title: "Industry Expert",

                description:
                    "Mastering my field and becoming a recognized specialist.",

                icon: <Sparkles size={30} />,
            },

            {
                id: "manager",

                title: "Leading Teams",

                description:
                    "Managing people, projects, and making strategic decisions.",

                icon: <Flag size={30} />,
            },

            {
                id: "entrepreneur",

                title: "Building My Own Business",

                description:
                    "Launching products or creating a successful company.",

                icon: <Rocket size={30} />,
            },

            {
                id: "exploring",

                title: "Still Exploring",

                description:
                    "Keeping an open mind while discovering what suits me best.",

                icon: <Compass size={30} />,
            },
        ],
    },
    {
        id: 11,

        category: "Values",

        question: "What's most important to you in your future career?",

        description:
            "If you could only choose one, what would matter the most?",

        type: "single-choice",

        options: [
            {
                id: "salary",

                title: "High Salary",

                description:
                    "Financial growth and long-term earning potential are my priority.",

                icon: <BadgeDollarSign size={30} />,
            },

            {
                id: "impact",

                title: "Making an Impact",

                description:
                    "I want my work to positively influence people or society.",

                icon: <HeartHandshake size={30} />,
            },

            {
                id: "creativity",

                title: "Creative Freedom",

                description:
                    "I want the freedom to innovate and express new ideas.",

                icon: <Lightbulb size={30} />,
            },

            {
                id: "stability",

                title: "Job Stability",

                description:
                    "I value security, consistency, and a predictable career path.",

                icon: <ShieldCheck size={30} />,
            },
        ],
    },
    {
        id: 12,

        category: "Workplace",

        question: "Where do you think you'd thrive the most?",

        description:
            "Choose the environment that excites you the most.",

        type: "single-choice",

        options: [
            {
                id: "startup",

                title: "Startup",

                description:
                    "Fast-moving teams where I can wear multiple hats and learn quickly.",

                icon: <Rocket size={30} />,
            },

            {
                id: "corporate",

                title: "Large Company",

                description:
                    "Structured organizations with clear growth opportunities.",

                icon: <Building2 size={30} />,
            },

            {
                id: "remote",

                title: "Remote / Flexible",

                description:
                    "Working from anywhere with flexibility and independence.",

                icon: <LaptopMinimal size={30} />,
            },

            {
                id: "global",

                title: "International Environment",

                description:
                    "Collaborating with people from different cultures around the world.",

                icon: <Globe size={30} />,
            },
        ],
    },
    {
        id: 13,

        category: "Personality",

        question: "During a group project, what role do you naturally take?",

        description:
            "Choose the role that feels most like you.",

        type: "single-choice",

        options: [
            {
                id: "leader",

                title: "Coordinate the Team",

                description:
                    "I organize tasks, make decisions, and keep everyone aligned.",

                icon: <Users size={30} />,
            },

            {
                id: "builder",

                title: "Build the Solution",

                description:
                    "I focus on creating and implementing the actual work.",

                icon: <Wrench size={30} />,
            },

            {
                id: "researcher",

                title: "Research & Analyze",

                description:
                    "I gather information before suggesting the best approach.",

                icon: <BookOpen size={30} />,
            },

            {
                id: "support",

                title: "Help Wherever Needed",

                description:
                    "I'm flexible and enjoy supporting the team wherever I can.",

                icon: <Handshake size={30} />,
            },
        ],
    },
    {
        id: 14,

        category: "Career Journey",

        question: "What's your biggest challenge right now?",

        description:
            "Choose the obstacle that's holding you back the most.",

        type: "single-choice",

        options: [
            {
                id: "confused",

                title: "Choosing the Right Career",

                description:
                    "I'm unsure which career path truly fits my interests and strengths.",

                icon: <Compass size={30} />,
            },

            {
                id: "skills",

                title: "Building the Right Skills",

                description:
                    "I know what I want but don't know what to learn next.",

                icon: <GraduationCap size={30} />,
            },

            {
                id: "confidence",

                title: "Lack of Confidence",

                description:
                    "I'm not confident enough to pursue opportunities or apply for roles.",

                icon: <UserRoundSearch size={30} />,
            },

            {
                id: "experience",

                title: "Getting Experience",

                description:
                    "I'm struggling to find internships, projects, or practical experience.",

                icon: <Play size={30} />,
            },
        ],
    },

];