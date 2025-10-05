import { useState, useCallback, JSX } from "react";

import React from "react";

interface FileSystemItem {
  type: "file" | "directory";
  content?: string | FileSystem;
}

interface FileSystem {
  [key: string]: FileSystemItem;
}

interface GameState {
  location: string;
  inventory: string[];
  awareness: number;
  health: number;
  isGameOver: boolean;
}

interface ChallengeState {
  currentChallenge: string | null;
  challengeProgress: number;
  challengeSolved: boolean;
}

export function useCommands() {
  const [currentPath, setCurrentPath] = useState<string[]>(["home", "user"]);
  const [gameState, setGameState] = useState<GameState>({
    location: "construct",
    inventory: [],
    awareness: 0,
    health: 100,
    isGameOver: false,
  });
  const [files, setFiles] = useState<Record<string, string>>({});
  const [isVimActive, setIsVimActive] = useState(false);
  const [vimContent, setVimContent] = useState("");
  const [vimMode, setVimMode] = useState("normal");
  const [cursor, setCursor] = useState({ row: 0, col: 0 });
  const [currentFileName, setCurrentFileName] = useState("");
  const [challengeState, setChallengeState] = useState<ChallengeState>({
    currentChallenge: null,
    challengeProgress: 0,
    challengeSolved: false,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<{
    title: string;
    description: string;
    hint: string;
  } | null>(null);
  const [currentChallenge, setCurrentChallenge] = useState<{
    name: string;
    description: string;
    solution: string;
    hint: string;
  } | null>(null);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [infoModalContent, setInfoModalContent] = useState<{
    title: string;
    content: React.ReactNode;
  }>({ title: "", content: null });

  const handleOpenChallenge = (content: {
    title: string;
    description: string;
    hint: string;
  }) => {
    setModalContent(content);
    setIsModalOpen(true);
  };

  const asciiArt = `
██████╗  █████╗ ██╗  ██╗███████╗██╗  ██╗██╗████████╗██╗███████╗
██╔══██╗██╔══██╗██║ ██╔╝██╔════╝██║  ██║██║╚══██╔══╝██║██╔════╝
██████╔╝███████║█████╔╝ ███████╗███████║██║   ██║   ██║███████╗
██╔══██╗██╔══██║██╔═██╗ ╚════██║██╔══██║██║   ██║   ╚═╝╚════██║
██║  ██║██║  ██║██║  ██╗███████║██║  ██║██║   ██║   ██╗███████║
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝   ╚═╝   ╚═╝╚══════╝

██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗ 
██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝ 
`.trim();

  const getTimestamp = () => {
    return new Date().toLocaleString("en-US", { hour12: false });
  };
  const projectInfo = {
    Kernel: {
      description:
        "A versatile and production-ready smart contract development environment on Morph. Kernel AI combines speed, security, and intelligence to streamline the entire contract development lifecycle for developers on Polkadot.",
      technologies: [
        "Smart Contracts",
        "AI Integration",
        "Blockchain Development",
      ],
      features: [
        "Fast contract development",
        "Secure auditing tools",
        "Efficient deployment pipeline",
      ],
      github: "https://github.com/datmedevil17/kernel-morph",
    },
    JansunwAI: {
      description:
        "An AI-powered public grievance redressal platform that streamlines citizen complaints and government responses. Features intelligent complaint categorization, automated routing, and real-time status tracking.",
      technologies: ["Next.js", "TailwindCSS", "OpenAI GPT-4", "NLP"],
      features: [
        "Multi-language support",
        "Voice-to-text input",
        "Automated sentiment analysis",
        "Blockchain-based audit trail",
      ],
      github: "https://github.com/datmedevil17/jansunwAI",
    },
    Conneqt: {
      description:
        "A decentralized platform connecting researchers, doctors, and clients to collaborate, fund, and govern scientific research transparently. Uses blockchain and IPFS for secure version control and on-chain crowdfunding.",
      technologies: ["Next.js", "Tailwind CSS", "Wagmi", "OnchainKit", "IPFS"],
      features: [
        "Transparent collaboration",
        "Role-based access control",
        "On-chain crowdfunding",
      ],
      github: "https://github.com/datmedevil17/Conneqt",
    },
    Excallibur: {
      description:
        "A Web3-enabled multiplayer arena shooter with on-chain tracking of in-game events. Players have true digital ownership and tradable NFT assets, while enjoying responsive 3D environments and real-time competitive gameplay.",
      technologies: ["Three.js", "Web3", "NFTs", "Blockchain Gaming"],
      features: [
        "On-chain event tracking",
        "Customizable loadouts",
        "Real-time leaderboard",
        "Player-driven progression",
      ],
      github: "https://github.com/datmedevil17/Excallibur",
    },
    Eventory: {
      description:
        "A blockchain-powered event management platform combining Arbitrum, AI, and VR technologies. Provides secure ticketing, intelligent event recommendations, and immersive virtual attendance for organizers and attendees.",
      technologies: ["Arbitrum Blockchain", "AI", "VR", "Event Management"],
      features: [
        "Personalized dashboards",
        "Secure resale marketplace",
        "AI-driven chatbot",
        "Tamper-proof on-chain transactions",
      ],
      github: "https://github.com/datmedevil17/Eventory",
    },
    Imagine: {
      description:
        "MetaGallery is a decentralized metaverse platform for showcasing, buying, and auctioning digital art in immersive 3D environments. Blockchain ensures true digital ownership and transparent auctions.",
      technologies: ["Blockchain", "3D Metaverse", "NFTs", "Smart Contracts"],
      features: [
        "Curated virtual galleries",
        "Live NFT auctions",
        "Real-time bidding",
        "Interactive 3D navigation",
      ],
      github: "https://github.com/datmedevil17/imagine",
    },
    Melody: {
      description:
        "A decentralized music platform where artists can upload songs, and users can listen, comment, and tip creators. The platform rewards engagement with tokens, creating a dynamic ecosystem for artists and fans.",
      technologies: [
        "Web3",
        "Blockchain",
        "Music Streaming",
        "Smart Contracts",
      ],
      features: [
        "Artist-fan engagement",
        "Token-based tipping",
        "Personalized dashboards",
        "My Songs/My Artists tracking",
      ],
      github: "https://github.com/datmedevil17/Melody",
    },
    "Study-DAO": {
      description:
        "A decentralized learning platform revolutionizing online education with blockchain and collaborative governance. Enables peer-to-peer learning, token-based incentives, and automated certification using NFTs.",
      technologies: [
        "Next.js",
        "Ethereum Smart Contracts",
        "IPFS",
        "DAO Governance",
      ],
      features: [
        "Decentralized content creation",
        "Token incentives for learners",
        "Automated NFT certification",
        "Reputation-based content curation",
      ],
      github: "https://github.com/datmedevil17/hack-web3conf",
    },
  };

  const socialInfo = {
    github: {
      username: "datedevil17",
      url: "https://github.com/datmedevil17",
      description: "Check out my open-source projects and contributions",
    },
    linkedin: {
      username: "rakshit-shukla-15609b2a5",
      url: "https://www.linkedin.com/in/rakshit-shukla-15609b2a5/",
      description: "Connect with me professionally and see my work experience",
    },
    twitter: {
      username: "datmedevil.eth",
      url: "https://x.com/Rakshxt01__",
      description:
        "Follow me for tech insights and updates on my latest projects",
    },
  };

  const fileSystem: FileSystem = {
    home: {
      type: "directory",
      content: {
        user: {
          type: "directory",
          content: {
            projects: {
              type: "directory",
              content: {
                "Excallibur": {
                  type: "file",
                  content: "https://github.com/datmedevil17/excallibur",
                },
                "Kernel": {
                  type: "file",
                  content: "https://github.com/datmedevil17/kernel-morph",
                },
                "Study Dao": {
                  type: "file",
                  content: "https://github.com/datmedevil17/hack-web3conf",
                },
                "Imagine": {
                  type: "file",
                  content: "https://github.com/datmedevil17/imagine",
                },
                "Eventory": {
                  type: "file",
                  content:
                    "https://github.com/datmedevil17/eventory",
                },
                "Conneqt": {
                  type: "file",
                  content: "https://github.com/datmedevil17/conneqt",
                },
           
                "JansunwAI": {
                  type: "file",
                  content: "https://github.com/datmedevil17/jansunwAI",
                },
                "MonetizeYourTweet": {
                  type: "file",
                  content: "https://github.com/datmedevil17/sweet-solana-twitter",
                },
                "Melody": {
                  type: "file",
                  content: "https://github.com/datmedevil17/melody",
                },
              },
            },
            documents: {
              type: "directory",
              content: {
                "resume.pdf": {
                  type: "file",
                  content: "https://drive.google.com/file/d/1bPkUYOBziDW_K2udHAjxgY7epvJoA731/view?usp=drive_link",
                },
                "notes.txt": {
                  type: "file",
                  content: "https://example.com/notes.txt",
                },
                "resume.txt": {
                  type: "file",
                  content: `Rakshit Shukla
rakshitshukla17@gmail.com+91-8543998473§GitHubïLinkedInTwitter
Education
•Indian Institute of Information Technology, Lucknow 2023 – May 2027
–B.Tech in Computer Science and Business
Skills
•Languages:Rust, Solidity, Golang, TypeScript, JavaScript, Python, C/C++
•Technologies: Wagmi, EVM, Anchor, Next, Cryptography, Sorobon, React.js,
Node.js
•Other Skills:Docker, Web3Auth, IPFS, Chainlink, TheGraph, Git, SQL
Work Experience
•Blockchain Developer, Deon LabsApril 2024 – Present
–Spearheaded the development of Account Abstraction Solutions for Cosmos Chains using Rust, creating robust
contracts for Entrypoint, Accounts, and Paymaster.
–Designed and optimized smart contracts and relayers with sub-10ms latency for real-time data oracle integration
across Cosmos and EVM chains.
–Mentored 100+ developers globally, enhancing the adoption of Oraichain and modern blockchain methodolo-
gies.
•Full-Stack Engineer, FreelanceMay 2023 – Aug 2023
–Delivered 10+ responsive decentralized applications (dApps) with seamless blockchain integration, leveraging
Ethereum and Cosmos.
–Enhanced  performance  by  30%  through  optimization  of  Web3.js/Ethers.js,  ensuring  efficient  gas  usage  and
real-time data updates.
–Collaborated with smart contract developers to create user-centric interfaces for DeFi apps, token swaps, and
NFT platforms.
Projects
•Kernel§GitHub: https://github.com/datmedevil17/kernel-morph
–Built a versatile smart contract development environment on Morph blockchain combining AI, security, and speed.
–Streamlined the entire contract development lifecycle for developers on Polkadot's cutting-edge infrastructure.
–Integrated AI-powered auditing tools and efficient deployment pipelines for enhanced developer experience.
•Excallibur§GitHub: https://github.com/datmedevil17/excallibur
–Developed a Web3 multiplayer arena shooter on Monad blockchain with on-chain event tracking and NFT assets.
–Implemented true digital ownership through blockchain integration, enabling tradable skins and items.
–Built responsive 3D environments using Three.js with real-time competitive gameplay and leaderboards.
•JansunwAI§GitHub: https://github.com/datmedevil17/jansunwAI
–Created an AI-powered public grievance platform reducing resolution times by 60% through intelligent automation.
–Implemented multi-language support, sentiment analysis, and blockchain-based transparency for government responses.
–Integrated OpenAI GPT-4 for automated complaint categorization and routing to relevant departments.
•Conneqt§GitHub: https://github.com/datmedevil17/conneqt
–Built a decentralized research collaboration platform connecting researchers, doctors, and clients transparently.
–Enabled secure version control and on-chain crowdfunding using blockchain and IPFS technologies.
–Implemented role-based access control and community governance for scientific research projects.
•Eventory§GitHub: https://github.com/datmedevil17/eventory
–Developed a blockchain-powered event management platform on Arbitrum with AI-driven recommendations.
–Integrated VR attendance capabilities and secure resale marketplace with tamper-proof transactions.
–Created personalized dashboards and intelligent chatbot for enhanced user experience.
•Melody§GitHub: https://github.com/datmedevil17/melody
–Built a decentralized music platform on Starknet enabling artists to monetize content through token-based tipping.
–Implemented personalized dashboards with "My Songs" and "My Artists" tracking for enhanced user engagement.
–Created collaborative features allowing artists to connect and develop new tracks within the ecosystem.
•Imagine (MetaGallery)§GitHub: https://github.com/datmedevil17/imagine
–Developed a decentralized metaverse platform for showcasing and auctioning digital art in 3D environments.
–Enabled true digital ownership through blockchain integration with transparent auctions and verifiable provenance.
–Built immersive virtual galleries with real-time bidding and interactive 3D navigation using Three.js.
•Study-DAO§GitHub: https://github.com/datmedevil17/hack-web3conf
–Created a decentralized learning platform with DAO governance and blockchain-based incentive mechanisms.
–Implemented peer-to-peer learning with token rewards for course completion and content contribution.
–Integrated IPFS for decentralized content storage and NFT certification for learning achievements.
Achievements
•Winner, Multiple Blockchain Hackathons:  Successfully developed and deployed winning solutions across various 
blockchain ecosystems including Morph, Monad, Arbitrum, and Starknet.
•AI & Web3 Innovation Leader:  Created cutting-edge solutions combining AI and blockchain technology, including 
Kernel AI development environment and JansunwAI public grievance platform.
•Multi-Chain Development Expert:  Built applications across 8+ different blockchain networks, demonstrating 
adaptability and deep technical knowledge of diverse protocols.
•Full-Stack Web3 Developer:  Delivered end-to-end decentralized applications from smart contract development 
to responsive frontend interfaces using modern technologies.
•Community Builder:  Mentored developers globally and contributed to blockchain ecosystem growth through 
educational content and technical guidance.
Extra Curricular Activities
•Active GitHub Contributor:  Maintaining 9+ active repositories with regular updates and community engagement.
•Web3 Community Engagement:  Participating in blockchain hackathons, developer meetups, and technical discussions.
•Technical Content Creation:  Successfully Conducted Hackofiesta Lucknow's biggest Web3 Hackathon.`,
                },
              },
            },
            social: {
              type: "directory",
              content: {
                github: {
                  type: "file",
                  content: "https://github.com/datmedevil17",
                },
                linkedin: {
                  type: "file",
                  content:
                    "https://www.linkedin.com/in/rakshit-shukla-15609b2a5/",
                },
                twitter: {
                  type: "file",
                  content: "https://x.com/Rakshxt01__",
                },
              },
            },
            ".bashrc": { type: "file", content: "Bash configuration file" },
          },
        },
      },
    },
    etc: {
      type: "directory",
      content: {
        hosts: { type: "file", content: "Hosts file" },
        passwd: { type: "file", content: "Password file" },
      },
    },
    var: {
      type: "directory",
      content: {
        log: {
          type: "directory",
          content: {
            "system.log": { type: "file", content: "System log file" },
          },
        },
      },
    },
  };

  const gameLocations = {
    construct: {
      description:
        "You find yourself in the Construct, a pristine white void. Before you stands a table with two pills - one red, one blue. Morpheus waits for your choice.",
      availableCommands: [
        "look",
        "take red pill",
        "take blue pill",
        "talk to morpheus",
        "examine pills",
      ],
    },
    matrix: {
      description:
        "Cascading green code fills your vision. The familiar city materializes around you, but now you see it for what it really is - a prison for the mind.",
      availableCommands: [
        "look",
        "hack terminal",
        "dodge bullet",
        "find phone",
        "fight agent",
        "analyze code",
        "solve challenge",
        "submit_solution",
      ],
    },
    training: {
      description:
        "You're in the Construct's training program. The dojo is minimalist, focused. Everything from weapons to training simulations is available here.",
      availableCommands: [
        "look",
        "train combat",
        "practice dodge",
        "learn techniques",
        "spar",
        "meditate",
      ],
    },
    zion: {
      description:
        "The last human city, deep beneath the Earth's surface. The air hums with machinery, and the hope of humanity surrounds you.",
      availableCommands: [
        "look",
        "train skills",
        "meet morpheus",
        "defend zion",
        "rally humans",
        "upgrade weapons",
      ],
    },
    machineCity: {
      description:
        "You've reached the heart of the machine world. Towering structures of metal and circuitry surround you. The fate of both humans and machines hangs in the balance.",
      availableCommands: ["look", "negotiate", "fight", "sacrifice", "return"],
    },
  };

  const handleConstructCommands = (command: string) => {
    switch (command) {
      case "take red pill":
        setGameState((prev) => ({
          ...prev,
          location: "training",
          awareness: prev.awareness + 20,
          health: Math.max(prev.health - 10, 0),
          inventory: [...prev.inventory, "neural interface"],
        }));
        return "You take the red pill. The world dissolves around you as your mind is freed from the Matrix. You awaken to the harsh reality, ready to begin your training. Your health decreases slightly due to the shock.";

      case "take blue pill":
        setGameState((prev) => ({ ...prev, isGameOver: true }));
        return "You take the blue pill. The simulation ends, leaving you to return to your comfortable prison. Game Over.";

      case "talk to morpheus":
        setGameState((prev) => ({ ...prev, awareness: prev.awareness + 5 }));
        return "Morpheus explains: 'You've felt it your entire life. Something is wrong with the world. You don't know what it is, but it's there, like a splinter in your mind, driving you mad.' Your awareness increases slightly.";

      case "examine pills":
        setGameState((prev) => ({ ...prev, awareness: prev.awareness + 2 }));
        return "The red pill represents the truth of reality, no matter how difficult. The blue pill offers the comfort of blissful ignorance. Your choice will determine your fate. Your awareness increases slightly as you contemplate the decision.";
      default:
        return "Unknown command. Type 'help' to see available commands.";
    }
  };

  const handleTrainingCommands = (command: string) => {
    switch (command) {
      case "train combat":
        if (Math.random() > 0.7) {
          setGameState((prev) => ({
            ...prev,
            awareness: prev.awareness + 15,
            health: Math.max(prev.health - 5, 0),
          }));
          return "You practice martial arts in the dojo. Your movements become faster, more fluid. Your awareness of the system grows, but you sustain minor injuries.";
        } else {
          setGameState((prev) => ({ ...prev, awareness: prev.awareness + 10 }));
          return "You practice martial arts in the dojo. Your movements become faster, more fluid. Your awareness of the system grows.";
        }

      case "practice dodge":
        if (gameState.awareness >= 30) {
          if (Math.random() > 0.6) {
            setGameState((prev) => ({
              ...prev,
              awareness: prev.awareness + 20,
            }));
            return "Time seems to slow as you move. You're beginning to see the code behind the bullets.";
          } else {
            setGameState((prev) => ({
              ...prev,
              health: Math.max(prev.health - 15, 0),
            }));
            return "You're not fast enough. A bullet grazes you, causing damage.";
          }
        } else {
          return "You're not yet ready. Keep training to increase your awareness.";
        }

      case "learn techniques":
        setGameState((prev) => ({
          ...prev,
          awareness: prev.awareness + 10,
          inventory: [...prev.inventory, "combat_training"],
        }));
        return "You absorb various combat techniques directly into your mind. The boundaries between the real and digital blur.";

      case "spar":
        if (Math.random() > 0.5) {
          setGameState((prev) => ({
            ...prev,
            awareness: prev.awareness + 10,
            health: Math.max(prev.health - 10, 0),
          }));
          return "You spar with an AI simulation, testing your growing abilities. You take some hits but learn from the experience.";
        } else {
          setGameState((prev) => ({ ...prev, awareness: prev.awareness + 5 }));
          return "You spar with an AI simulation, successfully avoiding most attacks.";
        }

      case "meditate":
        if (gameState.awareness >= 50) {
          setGameState((prev) => ({
            ...prev,
            location: "matrix",
            health: Math.min(prev.health + 20, 100),
          }));
          return "Through deep meditation, you achieve a new understanding of the Matrix. You're ready to re-enter the system. Your health improves as you center yourself.";
        } else {
          setGameState((prev) => ({
            ...prev,
            awareness: prev.awareness + 5,
            health: Math.min(prev.health + 5, 100),
          }));
          return "You meditate on the nature of reality. Continue training to increase your awareness. Your health improves slightly.";
        }
      default:
        return "Unknown command. Type 'help' to see available commands.";
    }
  };

  const handleMatrixCommands = (
    command: string,
    args: string[]
  ): string | undefined => {
    switch (command) {
      case "hack terminal":
        if (Math.random() > 0.6) {
          const challengeType =
            Math.random() > 0.5 ? "cryptographic" : "coding";
          const challenges =
            challengeType === "cryptographic"
              ? cryptographicChallenges
              : codingChallenges;
          const challenge =
            challenges[Math.floor(Math.random() * challenges.length)];
          setCurrentChallenge(challenge);
          setChallengeState({
            currentChallenge: challenge.name,
            challengeProgress: 0,
            challengeSolved: false,
          });
          setGameState((prev) => ({
            ...prev,
            awareness: prev.awareness + 15,
            inventory: [...prev.inventory, "access_codes"],
          }));
          return `Success! You've hacked into a terminal. A new ${challengeType} challenge is available. Type 'solve challenge' to view and attempt the challenge.`;
        } else {
          setGameState((prev) => ({
            ...prev,
            awareness: Math.max(0, prev.awareness - 10),
            health: Math.max(prev.health - 20, 0),
          }));
          return "The hack fails. Agents may have been alerted to your presence. Your awareness slightly decreases and you take damage from a system shock.";
        }

      case "solve challenge":
        if (currentChallenge) {
          setModalContent({
            title: currentChallenge.name,
            description: currentChallenge.description,
            hint: currentChallenge.hint,
          });
          setIsModalOpen(true);
          return `Challenge: ${currentChallenge.name}

Opening challenge details. Please check the terminal window to view and attempt the challenge.`;
        }
        return "No active challenge. Hack a terminal first.";

      case "check_solution":
        if (currentChallenge) {
          const userSolution = args.join(" ").trim().toLowerCase();
          if (userSolution === currentChallenge.solution.toLowerCase()) {
            setChallengeState((prev) => ({ ...prev, challengeSolved: true }));
            setGameState((prev) => ({
              ...prev,
              awareness: prev.awareness + 25,
              inventory: [
                ...prev.inventory,
                `solved_${currentChallenge.name
                  .toLowerCase()
                  .replace(/\s+/g, "_")}`,
              ],
            }));
            setCurrentChallenge(null);
            setIsModalOpen(false);
            setModalContent(null);
            return "Correct! You've solved the challenge. Your awareness of the system has greatly increased, and you've gained a new item in your inventory.";
          } else {
            setGameState((prev) => ({
              ...prev,
              health: Math.max(prev.health - 10, 0),
            }));
            return "Incorrect solution. The system's defenses have damaged you. Try again.";
          }
        }
        return "No active challenge or invalid command format.";
      default:
        return undefined;
    }
  };

  const handleZionCommands = (command: string) => {
    switch (command) {
      case "train skills":
        setGameState((prev) => ({
          ...prev,
          awareness: prev.awareness + 25,
          health: Math.min(prev.health + 10, 100),
        }));
        return "You spend time in the Zion combat simulator, honing your abilities to their peak. Your health improves slightly.";

      case "meet morpheus":
        setGameState((prev) => ({ ...prev, awareness: prev.awareness + 15 }));
        return "Morpheus shares wisdom about the nature of the Matrix: 'Remember, there is a difference between knowing the path and walking the path.' Your awareness increases.";

      case "defend zion":
        if (gameState.awareness >= 90 && gameState.health >= 80) {
          setGameState((prev) => ({ ...prev, location: "machineCity" }));
          return `Your leadership in defending Zion has been crucial. The machines have called for a parley. 
You've been chosen to represent humanity in the Machine City. Prepare for the final confrontation.`;
        } else if (gameState.awareness >= 90) {
          setGameState((prev) => ({
            ...prev,
            health: Math.max(prev.health - 30, 0),
          }));
          return "Your awareness is high, but your physical condition isn't at its peak. You fight valiantly but sustain injuries. Zion survives, but at a great cost.";
        } else {
          setGameState((prev) => ({
            ...prev,
            health: Math.max(prev.health - 50, 0),
          }));
          return "The machines are too powerful. Zion suffers heavy losses, and you're severely injured. The resistance continues, but the future looks grim.";
        }

      case "rally humans":
        setGameState((prev) => ({
          ...prev,
          awareness: prev.awareness + 15,
          health: Math.min(prev.health + 5, 100),
        }));
        return "You share your knowledge and experiences, inspiring others to push their own boundaries of awareness. The unity boosts morale, slightly improving your health.";

      case "upgrade weapons":
        if (!gameState.inventory.includes("emp_device")) {
          setGameState((prev) => ({
            ...prev,
            inventory: [...prev.inventory, "emp_device"],
            awareness: prev.awareness + 10,
          }));
          return "You help upgrade Zion's defensive capabilities, adding EMP devices to your arsenal. Your technical understanding improves, increasing your awareness.";
        } else {
          setGameState((prev) => ({ ...prev, awareness: prev.awareness + 5 }));
          return "The weapons are already at their peak efficiency. You spend time fine-tuning them, gaining a slight increase in awareness.";
        }
      default:
        return "Unknown command. Type 'help' to see available commands.";
    }
  };

  const handleMachineCityCommands = (command: string) => {
    switch (command) {
      case "negotiate":
        if (gameState.awareness >= 95) {
          setGameState((prev) => ({ ...prev, isGameOver: true }));
          return `Your high level of awareness allows you to see the bigger picture. You successfully negotiate a truce between humans and machines, establishing a new era of coexistence. Congratulations, you've completed the Matrix simulation!|GAME_OVER`;
        } else {
          return `Your attempt at negotiation fails. The machines do not believe in your sincerity or understanding. Keep trying or explore other options.`;
        }
      case "fight":
        if (gameState.health >= 90) {
          setGameState((prev) => ({ ...prev, isGameOver: true }));
          return `You engage in an epic battle with the machines. Your peak physical condition allows you to overcome their defenses. You destroy the central AI, freeing humanity. However, the cost is high, and the future remains uncertain. You've completed the Matrix simulation!|GAME_OVER`;
        } else {
          setGameState((prev) => ({
            ...prev,
            health: Math.max(prev.health - 40, 0),
          }));
          return `You fight bravely, but the machines overpower you. You're severely injured. If your health reaches 0, the simulation will end.`;
        }
      case "sacrifice":
        setGameState((prev) => ({ ...prev, isGameOver: true }));
        return `You choose to sacrifice yourself to reset the Matrix, following the path of The One. Your decision brings temporary peace, but the cycle continues. You've completed the Matrix simulation with a bittersweet ending.|GAME_OVER`;
      case "return":
        setGameState((prev) => ({ ...prev, location: "zion" }));
        return `You decide the risk is too great and return to Zion to regroup and rethink your strategy.`;
      default:
        return "Unknown command. Type 'help' to see available commands.";
    }
  };

  const handleGameCommand = (args: string[]) => {
    const command = args.join(" ").toLowerCase();
    const currentLocation =
      gameLocations[gameState.location as keyof typeof gameLocations];

    if (gameState.isGameOver) {
      return "The simulation has ended. Type 'exit' to leave the game.";
    }

    if (gameState.health <= 0) {
      setGameState((prev) => ({ ...prev, isGameOver: true }));
      return "Your health has reached 0. The simulation has ended.|GAME_OVER";
    }

    // Universal commands available in all locations
    switch (command) {
      case "look":
        return currentLocation.description;
      case "inventory":
        return `Your inventory contains: ${
          gameState.inventory.join(", ") || "nothing"
        }`;
      case "status":
        return `Your current awareness level is ${gameState.awareness}% and your health is ${gameState.health}%`;
      case "help":
        return `Available commands in ${gameState.location}:
${currentLocation.availableCommands.join("\n")}

Universal commands:
- look: Examine your surroundings
- inventory: Check your items
- status: Check your awareness level and health
- help: Show this help message
- exit: Exit the game`;
    }

    // Location-specific commands
    if (currentLocation.availableCommands.includes(command)) {
      switch (gameState.location) {
        case "construct":
          return handleConstructCommands(command);
        case "training":
          return handleTrainingCommands(command);
        case "matrix":
          return (
            handleMatrixCommands(command, args) ||
            "Unknown command. Type 'help' to see available commands."
          );
        case "zion":
          return handleZionCommands(command);
        case "machineCity":
          return handleMachineCityCommands(command);
      }
    }

    return "Unknown command. Type 'help' to see available commands.";
  };

  const cryptographicChallenges = [
    {
      name: "Blockchain Basics",
      description:
        "What consensus mechanism does Bitcoin use to validate transactions and create new blocks?",
      solution: "proof of work",
      hint: "It involves miners solving complex mathematical problems.",
    },
    {
      name: "Smart Contracts",
      description:
        "Which blockchain platform first introduced smart contracts?",
      solution: "ethereum",
      hint: "Vitalik Buterin created this platform.",
    },
    {
      name: "Web3 Knowledge",
      description:
        "What type of token standard is commonly used for NFTs on Ethereum?",
      solution: "erc721",
      hint: "It's a non-fungible token standard.",
    },
  ];

  const codingChallenges = [
    {
      name: "Anime Trivia",
      description:
        'In "Ghost in the Shell", what is the name of the cyber-brain augmentation virus that allows hackers to take over people\'s minds?',
      solution: "puppet master",
      hint: "It's also known as Project 2501.",
    },
    {
      name: "Matrix Knowledge",
      description: "What is the name of the last human city in The Matrix?",
      solution: "zion",
      hint: "It's located near the Earth's core.",
    },
    {
      name: "Cyberpunk Anime",
      description:
        'In "Akira", what is the name of the powerful psychic force that Tetsuo develops?',
      solution: "akira",
      hint: "The movie shares its name with this power.",
    },
  ];

  const handleSolveChallenge = (solution: string) => {
    if (currentChallenge) {
      const userSolution = solution.trim().toLowerCase();
      if (userSolution === currentChallenge.solution.toLowerCase()) {
        setChallengeState((prev) => ({ ...prev, challengeSolved: true }));
        setGameState((prev) => ({
          ...prev,
          awareness: prev.awareness + 25,
          inventory: [
            ...prev.inventory,
            `solved_${currentChallenge.name
              .toLowerCase()
              .replace(/\s+/g, "_")}`,
          ],
        }));
        setCurrentChallenge(null);
        setIsModalOpen(false);
        setModalContent(null);
        return "Correct! You've solved the challenge. Your awareness of the system has greatly increased, and you've gained a new item in your inventory.";
      } else {
        setGameState((prev) => ({
          ...prev,
          health: Math.max(prev.health - 10, 0),
        }));
        return "Incorrect solution. The system's defenses have damaged you. Try again.";
      }
    }
    return "No active challenge or invalid command format.";
  };

  const commands: Record<
    string,
    (args?: string[]) => string | JSX.Element | Promise<string>
  > = {
    help: () => `Available commands:
ℹ️  help     - Show this help message
👤 about    - Display information about me
🚀 skills   - List my technical skills
💼 projects - Show my project list
📞 contact  - Display my contact information
🎨 ascii    - Show ASCII art
🧹 clear    - Clear the terminal screen
🗣️  echo     - Repeat the given text
🕰️  date     - Show current date and time
📂 ls       - List contents of current directory
📁 cd       - Change directory
🗺️  pwd      - Print working directory
✨ touch    - Create a new file or access a link
📝 vim      - Open vim-style editor
🎮 play     - Start "The Matrix Simulation" text adventure game
🔍 grep     - Search for project information
💰 eth      - Ethereum-related commands (balance, gas, block)
📄 resume   - Open my resume PDF in a new tab

Matrix Simulation Game Commands:
- look: Examine your surroundings
- inventory: Check your items
- status: Check your awareness level and health
- [action]: Perform the action shown in the location description
- help: Show this help message

Your goal is to increase your awareness, navigate through the Matrix, and ultimately reach and defend Zion.`,
    about: () => {
      setInfoModalContent({
        title: "About Raj Rakshit Shukla",
        content: (
          <div className="space-y-4">
            <p>
              👋 Hi, I'm Raj Rakshit Shukla, a full-stack Web3 developer
              passionate about building functional, secure, and user-friendly
              decentralized applications. 🚀
            </p>
            <p className="font-semibold">💻 Technical Expertise:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong>Blockchain:</strong> Solidity, Rust, Cairo, Ether.js,
                Wagmi, Web3.js, GraphQL, Foundry, Hardhat, Anchor, Soroban
              </li>
              <li>
                <strong>Multi-Chain:</strong> Ethereum, Solana, Stellar,
                Starknet, Polygon, Arbitrum, Optimism
              </li>
              <li>
                <strong>Frontend:</strong> React, Next.js, Tailwind CSS,
                JavaScript, TypeScript, Framer Motion, Svelte, React Three Fiber
              </li>
              <li>
                <strong>Backend:</strong> Node.js, Express, MongoDB, PostgreSQL,
                Go, REST APIs, GraphQL
              </li>
              <li>
                <strong>Web3 Tools:</strong> IPFS, The Graph, WalletConnect,
                Push Protocol, Chainlink, OpenZeppelin
              </li>
              <li>
                <strong>DevOps & Tools:</strong> Git, GitHub Actions, Docker,
                Vercel, Netlify, Render, AWS
              </li>
              <li>
                <strong>Design:</strong> Figma, Adobe XD, Responsive Design,
                UI/UX principles
              </li>
            </ul>
            <p className="font-semibold">🔗 Blockchain & Web3 Experience:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Designed and deployed smart contracts using standards like
                ERC20, ERC721, ERC1155, and Soulbound Tokens (EIP-5114).
              </li>
              <li>
                Worked extensively with Ethereum, Solana (using Anchor
                framework), Stellar (Soroban), and Starknet ecosystems.
              </li>
              <li>
                Built decentralized applications with Solidity, Rust (Solana &
                Soroban), and Cairo programming languages.
              </li>
              <li>
                Integrated tools like Hardhat, Foundry, Anchor, ethers.js,
                Web3.js, Solana Web3.js, WalletConnect, Push Protocol, IPFS, and
                The Graph (GraphQL).
              </li>
              <li>
                Explored advanced concepts like zk-rollups, flash loans, Layer 2
                scaling solutions, and cross-chain bridges.
              </li>
              <li>
                Experience with DeFi protocols, NFT marketplaces, DAOs, and
                tokenomics design.
              </li>
            </ul>
            <p className="font-semibold">🎨 Frontend & Metaverse:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Craft immersive UI experiences using React, Next.js, Tailwind
                CSS, Framer Motion, and Three.js (React Three Fiber).
              </li>
              <li>
                Integrated 3D environments and interactive experiences for
                Metaverse-style applications.
              </li>
              <li>
                Built responsive, accessible, and performant web applications
                with modern design principles.
              </li>
            </ul>
            <p className="font-semibold">🏆 Additional Skills:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Smart contract security auditing and testing with best
                practices.
              </li>
              <li>Token economics and governance mechanism design.</li>
              <li>
                API development and integration (REST, GraphQL, WebSocket).
              </li>
              <li>Performance optimization and scalability solutions.</li>
            </ul>
            <p>
              ⚡ My focus is on delivering clean, modular code and meaningful
              blockchain experiences that push the limits of decentralization.
            </p>
            <p className="font-semibold text-center">
              🤝 Let's build something extraordinary together! 🚀
            </p>
          </div>
        ),
      });
      setTimeout(() => setIsInfoModalOpen(true), 100);
      return "Opening about information...";
    },
    skills: () => `My skills include:
🚀 JavaScript
🔷 TypeScript
⚛️ Next.js
🐹 Go (Golang)
🦀 Rust
🔗 Solidity
🐳 Docker
🖥️ C
📝 Vim
💡 Notion
🐰 Bun
⚛️ React
🌐 WebAssembly
🔧 Git`,
    projects: () => {
      setInfoModalContent({
        title: "My Projects",
        content: (
          <div className="space-y-6">
            {Object.entries(projectInfo).map(([name, info]) => (
              <div
                key={name}
                className="border border-green-400 p-4 rounded-lg"
              >
                <h3 className="text-lg font-semibold text-green-400 mb-2">
                  {name}
                </h3>
                <p className="text-green-300 mb-2">{info.description}</p>
                <p className="mb-2">
                  <span className="font-semibold">Technologies:</span>{" "}
                  {info.technologies.join(", ")}
                </p>
                <div className="mb-2">
                  <p className="font-semibold mb-1">Features:</p>
                  <ul className="list-disc list-inside">
                    {info.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <p>
                  <a
                    href={info.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    GitHub Repository
                  </a>
                </p>
              </div>
            ))}
          </div>
        ),
      });
      setTimeout(() => setIsInfoModalOpen(true), 100);
      return "Opening projects information...";
    },
    contact: () => `You can reach me at:
📧 Email : rakshitshukla17@gmail.com
LinkedIn: rakshit-shukla-15609b2a5
🐦 Twitter: Rakshxt01__`,
    ascii: () => asciiArt,
    clear: () => "CLEAR",
    echo: (args) => (args ? args.join(" ") : ""),
    date: () => getTimestamp(),
    ls: (args) => {
      let targetPath = currentPath;
      if (args && args.length > 0) {
        targetPath = resolvePath(args[0]);
      }
      let currentDir = navigateToPath(targetPath);
      if (typeof currentDir === "string") {
        return currentDir;
      }
      if (currentDir.type !== "directory") {
        return `ls: ${targetPath.join("/")}: Not a directory`;
      }
      const fileSystemEntries = Object.entries(
        currentDir.content as FileSystem
      ).map(
        ([name, item]) =>
          `${item.type === "directory" ? "d" : "-"}rw-r--r-- 1 user user ${
            item.type === "directory" ? "4096" : "0"
          } ${getTimestamp()} ${name}`
      );

      const userFiles = Object.entries(files)
        .filter(([name, content]) => targetPath.join("/") === "home/user")
        .map(
          ([name, content]) =>
            `-rw-r--r-- 1 user user ${content.length} ${getTimestamp()} ${name}`
        );

      return [...fileSystemEntries, ...userFiles].join("\n");
    },
    cd: (args): string => {
      if (!args || args.length === 0) {
        setCurrentPath(["home", "user"]);
        return "";
      }
      const newPath = resolvePath(args[0]);
      const result = navigateToPath(newPath);
      if (typeof result === "string") {
        return result;
      }
      if (result.type === "directory") {
        setCurrentPath(newPath);

        // Check if we're entering a projects or social directory
        if (newPath.includes("projects") || newPath.includes("social")) {
          const item = navigateToPath(newPath) as FileSystemItem;
          if (
            item.type === "file" &&
            typeof item.content === "string" &&
            item.content.startsWith("http")
          ) {
            window.open(item.content, "_blank");
            return `Opened link: ${item.content}`;
          }
        }

        return "";
      } else {
        return `cd: ${args[0]}: Not a directory`;
      }
    },
    pwd: () => "/" + currentPath.join("/"),
    touch: (args) => {
      if (!args || args.length === 0) {
        return "touch: missing file operand";
      }
      const fileName = args[0];
      if (files[fileName]) {
        return `File '${fileName}' already exists.`;
      }
      setFiles((prevFiles) => ({ ...prevFiles, [fileName]: "" }));
      return `Created file: ${fileName}`;
    },
    vim: (args) => {
      if (!args || args.length === 0) {
        return "vim: missing file operand";
      }
      const fileName = args[0];
      if (!files[fileName]) {
        setFiles((prevFiles) => ({ ...prevFiles, [fileName]: "" }));
      }
      return `Opening ${fileName} in vim...`;
    },
    play: () => {
      setGameState({
        location: "construct",
        inventory: [],
        awareness: 0,
        health: 100,
        isGameOver: false,
      });
      return `Welcome to the Matrix Simulation!

You find yourself in the Construct, a loading program for the Matrix. Your mission is to navigate both the real and digital worlds, increase your awareness, and ultimately help defend Zion.

How to play:
1. Use "look" to examine your surroundings
2. Use "inventory" to check your items
3. Use "status" to check your awareness level and health
4. Type actions directly (e.g., "take red pill", "hack terminal", etc.)
5. Use "help" to see available commands in your current location

Remember: "Free your mind."

Type "look" to begin your journey.`;
    },
    game: (args) => {
      const [gameCommand, ...gameArgs] = args || [];
      if (gameCommand === "check_solution") {
        return (
          handleMatrixCommands("check_solution", gameArgs) ||
          "Invalid solution format."
        );
      }
      return handleGameCommand(args || []);
    },
    grep: (args) => {
      if (!args || args.length === 0) {
        return "Usage: grep <search_term> [file_name]";
      }
      const searchTerm = args[0].toLowerCase();
      const fileName = args[1];

      if (fileName) {
        if (files[fileName]) {
          const lines = files[fileName]
            .split("\n")
            .filter((line) => line.toLowerCase().includes(searchTerm));
          return lines.length > 0
            ? lines.join("\n")
            : `No matches found in ${fileName}`;
        } else {
          return `File ${fileName} not found`;
        }
      } else {
        const results: string[] = [];

        // Search in projects
        for (const [name, info] of Object.entries(projectInfo)) {
          if (
            name.toLowerCase().includes(searchTerm) ||
            info.description.toLowerCase().includes(searchTerm) ||
            info.technologies.some((tech) =>
              tech.toLowerCase().includes(searchTerm)
            ) ||
            info.features.some((feature) =>
              feature.toLowerCase().includes(searchTerm)
            )
          ) {
            results.push(`Project: ${name}`);
            results.push(`Description: ${info.description}`);
            results.push(`Technologies: ${info.technologies.join(", ")}`);
            results.push(`Features: ${info.features.join(", ")}`);
            results.push(`GitHub: ${info.github}`);
            results.push("");
          }
        }

        // Search in social links
        for (const [platform, info] of Object.entries(socialInfo)) {
          if (
            platform.toLowerCase().includes(searchTerm) ||
            info.username.toLowerCase().includes(searchTerm) ||
            info.description.toLowerCase().includes(searchTerm)
          ) {
            results.push(`Social: ${platform}`);
            results.push(`Username: ${info.username}`);
            results.push(`URL: ${info.url}`);
            results.push(`Description: ${info.description}`);
            results.push("");
          }
        }

        // Search in user files
        for (const [name, content] of Object.entries(files)) {
          const lines = content
            .split("\n")
            .filter((line) => line.toLowerCase().includes(searchTerm));
          if (lines.length > 0) {
            results.push(`File: ${name}`);
            results.push(...lines);
            results.push("");
          }
        }

        return results.length > 0 ? results.join("\n") : "No matches found";
      }
    },
    resume: () => {
      const resumeUrl = "/resume.pdf";
      window.open(resumeUrl, "_blank");
      return "Opening resume PDF in a new tab...";
    },
    close_modal: () => {
      setIsModalOpen(false);
      setModalContent(null);
      return "Modal closed.";
    },
    close_info_modal: () => {
      setIsInfoModalOpen(false);
      setInfoModalContent({ title: "", content: null });
      return "Modal closed.";
    },
    cat: (args) => {
      if (!args || args.length === 0) {
        return "Usage: cat <filename>";
      }

      const fileName = args[0];
      const targetPath = [...currentPath];
      const result = navigateToPath(targetPath);

      if (typeof result === "string") {
        return result;
      }

      // Check if file exists in current directory
      if (
        result.content &&
        typeof result.content === "object" &&
        fileName in result.content
      ) {
        const file = (result.content as FileSystem)[fileName];
        if (file.type === "file") {
          // Check if it's a URL (project/social link)
          if (
            typeof file.content === "string" &&
            file.content.startsWith("http")
          ) {
            window.open(file.content, "_blank");
            return `Opening ${fileName}...`;
          }
          return typeof file.content === "string" ? file.content : "";
        } else {
          return `cat: ${fileName}: Is a directory`;
        }
      }

      // Check user files
      if (files[fileName]) {
        return files[fileName];
      }

      return `cat: ${fileName}: No such file or directory`;
    },
  };

  function resolvePath(path: string): string[] {
    if (path === "/") {
      return [];
    }
    if (path.startsWith("/")) {
      return path.split("/").filter(Boolean);
    }
    if (path === "~") {
      return ["home", "user"];
    }
    if (path.startsWith("~/")) {
      return ["home", "user", ...path.slice(2).split("/").filter(Boolean)];
    }
    if (path === "..") {
      return currentPath.slice(0, -1);
    }
    return [...currentPath, ...path.split("/").filter(Boolean)].reduce(
      (acc, part) => {
        if (part === ".") return acc;
        if (part === "..") return acc.slice(0, -1);
        return [...acc, part];
      },
      [] as string[]
    );
  }

  function navigateToPath(path: string[]): FileSystemItem | string {
    let current: FileSystem | FileSystemItem = fileSystem;
    for (const part of path) {
      if (typeof current === "object" && "type" in current) {
        if (current.type !== "directory") {
          return `Not a directory: /${path.join("/")}`;
        }
        current = current.content as FileSystem;
      }
      if (!(part in current)) {
        return `No such file or directory: /${path.join("/")}`;
      }
      current = current[part];
    }
    // If current is a raw FileSystem, return error string
    if (typeof current === "object" && !("type" in current)) {
      return `Not a valid file or directory: /${path.join("/")}`;
    }
    // Ensure only FileSystemItem or string is returned
    if (typeof current === "object" && "type" in current) {
      return current as FileSystemItem;
    }
    return `Not a valid file or directory: /${path.join("/")}`;
  }

  const executeCommand = (
    command: string
  ): string | JSX.Element | Promise<string> => {
    const [cmd, ...args] = command.trim().split(" ");
    if (cmd in commands) {
      return commands[cmd](args);
    }
    return `Command not found: ${command}. Type 'help' for a list of available commands.`;
  };

  const resetGame = useCallback(() => {
    setGameState({
      location: "construct",
      inventory: [],
      awareness: 0,
      health: 100,
      isGameOver: false,
    });
  }, []);

  const openModal = (content: {
    title: string;
    description: string;
    hint: string;
  }) => {
    setModalContent(content);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setTimeout(() => {
      setIsModalOpen(false);
      setModalContent(null);
    }, 300); // 300ms delay
  };

  const handleFileOperation = (
    operation: "read" | "write" | "delete",
    fileName: string,
    content?: string
  ) => {
    switch (operation) {
      case "write":
        setFiles((prev) => ({ ...prev, [fileName]: content || "" }));
        break;
      case "read":
        return files[fileName] || "";
      case "delete":
        setFiles((prev) => {
          const newFiles = { ...prev };
          delete newFiles[fileName];
          return newFiles;
        });
        break;
    }
  };

  return {
    executeCommand,
    getCurrentPath: () => "/" + currentPath.join("/"),
    gameState,
    resetGame,
    isVimActive,
    vimContent,
    vimMode,
    cursor,
    setVimContent,
    setVimMode,
    setCursor,
    currentFileName,
    setCurrentFileName,
    files,
    setFiles,
    challengeState,
    setChallengeState,
    openModal,
    closeModal,
    isModalOpen,
    setIsModalOpen,
    modalContent,
    setModalContent,
    handleSolveChallenge,
    isInfoModalOpen,
    setIsInfoModalOpen,
    infoModalContent,
    handleFileOperation,
  };
}
