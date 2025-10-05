import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Code, Briefcase, BookOpen, Mail } from "lucide-react";
import Image from "next/image";

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}

const sections = [
  { id: "about", name: "About", icon: User },
  { id: "skills", name: "Skills", icon: Code },
  { id: "projects", name: "Projects", icon: Briefcase },
  { id: "education", name: "Education", icon: BookOpen },
  { id: "contact", name: "Contact", icon: Mail },
];
const projects = [
    {
      title: "Kernel",
      description:
"A versatile and production-ready smart contract development environment that redefines the experience of blockchain developers on Morph. Kernel AI combines exceptional speed, security, and intelligence to provide a seamless experience to develop, audit, and deploy smart contracts.With Kernel AI, developers can streamline the entire contract development lifecycle and fast-track their development journey on Polkadot's cutting-edge infrastructure.",
    
      link: "https://github.com/datmedevil17/kernel-morph",
    },
    {
      title: "JansunwAI",
      description:
        "JansunwAI is an innovative public grievance redressal platform that leverages artificial intelligence to streamline citizen complaints and government responses. Built with Next.js, TailwindCSS, and OpenAI's GPT-4, the platform features intelligent complaint categorization, automated routing to relevant departments, and real-time status tracking. The system employs natural language processing to analyze complaints, suggest solutions from similar resolved cases, and maintain a searchable knowledge base. Key features include multi-language support, voice-to-text input, automated sentiment analysis for feedback, and a transparent blockchain-based audit trail for complaint resolution. The platform has successfully reduced average resolution time by 60% and improved citizen satisfaction rates through its AI-powered assistance and efficient workflow management.",
     
      link: "https://github.com/datmedevil17/jansunwAI",
    },

    {
      title: "Conneqt",
      description:
        "Conneqt is a decentralized platform that brings together researchers, doctors, and clients to collaborate, fund, and govern scientific research in a transparent and trustless environment. Addressing the fragmentation in traditional research systems, Conneqt uses blockchain and IPFS to enable secure version control, role-based access to research documents, and on-chain crowdfunding. Built with Next.js, Tailwind CSS, Wagmi, and OnchainKit, the platform empowers users to directly participate in the research process — from proposing and editing papers to funding promising projects — all while ensuring transparency, traceability, and community governance.",
 
      link: "https://github.com/datmedevil17/Conneqt"
      },
    {
      title: "Excallibur",
      description:
        "Excalibur is a Web3-enabled multiplayer arena shooter that immerses players in high-stakes 1v1 duels, where strategy, reflexes, and blockchain ownership converge. Built on the decentralized Monad blockchain, every in-game event—from kills and respawns to weapon purchases and skin unlocks—is recorded on-chain, offering players true digital ownership and tradable NFT assets. With responsive 3D environments powered by Three.js and seamless wallet integration via RainbowKit, players can dive into dynamic, real-time combat, earn tokens based on performance, and climb the ranks from Private to Major. Featuring a risk-reward economy, customizable loadouts, and a real-time leaderboard, Excalibur redefines competitive gaming with provable scarcity and player-driven progression.",
     
      link: "https://github.com/datmedevil17/Excallibur",
    },
    {
      title: "Eventory",
      description:
        "Eventory is a next-gen blockchain-powered event management platform that redefines how users discover, attend, and interact with events. Combining Arbitrum blockchain, AI, and VR technologies, Eventory provides secure ticketing, intelligent event recommendations, and immersive virtual attendance. Attendees enjoy personalized dashboards, easy seat booking, and an AI-driven chatbot for event suggestions, while organizers benefit from powerful tools for event creation and VR integration. With a secure resale marketplace and tamper-proof transactions recorded on-chain, Eventory ensures transparency and trust throughout the event lifecycle—making participation smarter, seamless, and globally accessible.",
    
      link: "https://github.com/datmedevil17/Eventory",
    },
    {
      title: "Imagine",
      description:
        "MetaGallery is a decentralized metaverse platform where artists and collectors converge to showcase, buy, sell, and auction digital artwork in immersive 3D environments. Powered by blockchain, MetaGallery ensures true digital ownership, transparent auctions, and verifiable provenance for every piece of art. Users can explore curated virtual galleries, participate in live NFT auctions, and transact securely using smart contracts. Artists can mint their work as NFTs, set royalties, and reach a global audience without intermediaries. With support for wallet integration, real-time bidding, and interactive 3D navigation, MetaGallery reimagines the future of art discovery and commerce in the metaverse.",
      link: "https://github.com/datmedevil17/imagine",
    },
  
    {
      title: "Melody",
      description:
        "Melody is a decentralized music platform where artists can upload their songs, and users can listen, leave comments, and tip their favorite creators using platform tokens. Fans can mark artists as favorites, which then appear on their personalized dashboards, and discover new music through the Explore page and Artist pages. The platform also features a My Songs and My Artists section for each user to track their content and favorites. Melody fosters collaboration by allowing artists to connect and create new tracks, while users earn platform tokens for listening, which can be used to tip artists directly, creating a dynamic and rewarding ecosystem for both creators and fans.",
      link: "https://github.com/datmedevil17/Melody",
    },
    {
      title: "Study-DAO",
      description:
        "StudyDAO is a decentralized learning platform that revolutionizes online education through blockchain technology and collaborative governance. Built with Next.js, Ethereum smart contracts, and IPFS, the platform enables peer-to-peer learning, decentralized content creation, and token-based incentives. Students can earn tokens by completing courses, contributing content, or mentoring others, while educators can create and monetize courses with transparent revenue sharing. Key features include decentralized content storage on IPFS, automated certification using NFTs, reputation-based content curation, and DAO governance for curriculum decisions. The platform integrates Web3 wallets for seamless transactions, implements zk-proofs for private assessment verification, and uses smart contracts for automatic reward distribution. StudyDAO has successfully onboarded over 500 students and 50 educators, with a growing library of community-vetted educational content spanning technical and creative disciplines.",
      link: "https://github.com/datmedevil17/hack-web3conf",
    },
  ];
export function InfoModal({ isOpen, onClose, isDarkMode }: InfoModalProps) {
  const [activeSection, setActiveSection] = useState("about");

  const renderContent = () => {
    switch (activeSection) {
      case "about":
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <Image
                src="https://avatars.githubusercontent.com/u/143246160?v=4&size=64"
                alt="Raj Rakshit Shukla"
                className="w-24 h-24 rounded-full border-4 border-black"
              />
              <div>
                <h3 className="text-2xl font-bold">
                  Hey 👋 I`&apos;`m Raj Rakshit Shukla
                </h3>
                <p className="text-lg mt-2">
                  Full-Stack Web3 Developer | Blockchain Innovator | UI/UX
                  Enthusiast
                </p>
              </div>
            </div>

            <p className="text-lg">
              I’m a <b>Web3 developer</b> passionate about building
              decentralized applications that push the boundaries of innovation.
              My expertise spans <b>Ethereum, Starknet, and Solana</b>, where I
              work with <b>Solidity, Rust, and Cairo</b>
              to design secure and scalable smart contracts.
              <br />
              <br />
              On the <b>frontend</b>, I use{" "}
              <b>React, Next.js, Tailwind CSS, and Three.js</b> (via React Three
              Fiber) to craft immersive and interactive user
              experiences—including <b>3D Metaverse-style environments</b>. On
              the <b>backend</b>, I rely on{" "}
              <b>Node.js, Express, MongoDB, and Go</b> to create reliable,
              production-ready infrastructures.
              <br />
              <br />
              Recently, I’ve been exploring the <b>Solana ecosystem</b>,
              developing programs with <b>Rust + Anchor</b> to bring
              high-performance dApps to life. From <b>DeFi protocols</b> to{" "}
              <b>NFT marketplaces</b>, I enjoy experimenting with innovative use
              cases while ensuring a clean, modular codebase.
              <br />
              <br />
              My mission? To deliver meaningful blockchain solutions that merge
              functionality, scalability, and design into user-friendly
              experiences that truly embrace the spirit of decentralization. 🚀
            </p>

            <ul className="list-disc list-inside space-y-2">
              <li>
                🌱 Learning: Advanced zk-rollups, Layer 2 scaling, Solana DeFi,
                cross-chain interoperability
              </li>
              <li>
                💼 Open for: Collaborations in Web3, Solana, Ethereum, DeFi, NFT
                ecosystems, and Metaverse projects
              </li>
              <li>
                💬 Let`&apos;`s talk about: Smart Contracts, Decentralized
                Architectures, System Design, and futuristic Web3 trends
              </li>
              <li>
                🎮 Hobbies: Building 3D worlds, experimenting with UI/UX design,
                blockchain research, and gaming
              </li>
            </ul>
          </div>
        );
     case "skills":
  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold">🛠️ Languages & Tools</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          "Solidity",
          "Rust",
          "Cairo",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
          "Three.js",
          "Node.js",
          "Express",
          "MongoDB",
          "Go",
          "Docker",
          "Git",
          "GraphQL",
          "Hardhat",
          "Foundry",
          "Wagmi",
          "Figma",
          "Vercel",
          "Netlify",
          "Render"
        ].map((tool) => (
          <div
            key={tool}
            className="p-4 border-4 border-black bg-white text-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <span className="font-bold">{tool}</span>
          </div>
        ))}
      </div>
    </div>
  );

     case "projects":
  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold">✨ Amazing Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project.title}
            className="p-4 border-4 border-black bg-white text-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
    
            <h4 className="font-bold text-xl">{project.title}</h4>
            <p className="mt-2 text-sm">{project.description.substring(0, 200)}...</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-blue-500 hover:underline"
            >
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );

      case "education":
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">🎓 Education</h3>
            <div className="p-4 border-4 border-black bg-white text-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="font-bold text-xl">
                Indian Institute of Information Technology, Lucknow
              </h4>
              <p className="mt-2">
                B.Tech in Computer Science and Business
              </p>
              <p className="mt-1">Aug 2023 – July 2027</p>
            </div>
          </div>
        );
      case "contact":
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">📫 Let`&apos;`s Connect!</h3>
            <p className="text-lg">
              Ready to embark on an epic coding adventure? Whether you want to
              debug the matrix, raid a digital dungeon, or just chat about the
              latest tech, I`&apos;`m your player two! 🕹️👾
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="mailto:rakshitshukla17@gmail.com"
                className="p-4 border-4 border-black bg-white text-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100 transition-colors"
              >
                <h4 className="font-bold text-xl">Email</h4>
                <p className="mt-2">rakshitshukla17@gmail.com</p>
              </a>
              <a
                href="https://www.linkedin.com/in/rakshit-shukla-15609b2a5/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border-4 border-black bg-white text-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100 transition-colors"
              >
                <h4 className="font-bold text-xl">LinkedIn</h4>
                <p className="mt-2">Rakshit Shukla</p>
              </a>
              <a
                href="https://x.com/Rakshxt01__"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border-4 border-black bg-white text-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100 transition-colors"
              >
                <h4 className="font-bold text-xl">Twitter</h4>
                <p className="mt-2">@Rakshxt01__</p>
              </a>
              <a
                href="https://github.com/datmedevil17"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border-4 border-black bg-white text-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100 transition-colors"
              >
                <h4 className="font-bold text-xl">GitHub</h4>
                <p className="mt-2">datmedevil17</p>
              </a>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className={`w-full max-w-6xl h-[80vh] ${
              isDarkMode ? "bg-gray-800 text-white" : "bg-white text-black"
            } rounded-lg shadow-lg border-4 border-black overflow-hidden flex`}
          >
            {/* Sidebar */}
            <div
              className={`w-64 border-r-4 border-black ${
                isDarkMode ? "bg-gray-700" : "bg-gray-100"
              }`}
            >
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full p-4 flex items-center space-x-2 ${
                    activeSection === section.id
                      ? isDarkMode
                        ? "bg-gray-600"
                        : "bg-gray-200"
                      : ""
                  } hover:bg-gray-200 transition-colors`}
                >
                  <section.icon size={24} />
                  <span className="font-bold">{section.name}</span>
                </button>
              ))}
            </div>
            {/* Main content */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-3xl font-bold">
                  Rakshit Shukla -{" "}
                  {sections.find((s) => s.id === activeSection)?.name}
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              {renderContent()}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
