'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const moduleContent: Record<string, any> = {
  '01-physical-ai-intro': {
    title: 'Introduction to Physical AI',
    icon: '🤖',
    sections: [
      {
        heading: 'What is Physical AI?',
        content: 'Physical AI refers to artificial intelligence systems that interact with and manipulate the physical world through sensors, actuators, and embodied agents. Unlike traditional AI that operates purely in digital domains (text, images), Physical AI enables robots and autonomous systems to perceive, reason about, and act upon their environment.'
      },
      {
        heading: 'Key Components',
        content: 'Physical AI systems integrate three core capabilities: (1) Perception - using cameras, LiDAR, and sensors to understand the environment, (2) Planning - reasoning about actions and generating motion plans, and (3) Control - executing precise movements through actuators and motors. These components work together to enable intelligent physical behavior.'
      },
      {
        heading: 'Applications',
        content: 'Physical AI powers humanoid robots like Tesla Optimus and Figure 01, autonomous vehicles, warehouse robots, surgical systems, and drones. It combines computer vision, natural language understanding, and robotic control to perform complex real-world tasks that require both intelligence and physical manipulation.'
      },
      {
        heading: 'Challenges',
        content: 'Key challenges include: handling uncertainty in the real world, achieving robust perception across varying conditions, real-time control for safe operation, sim-to-real transfer (moving from simulation to physical robots), and learning generalizable behaviors that work across diverse environments.'
      }
    ]
  },
  '02-ros2': {
    title: 'ROS 2 Fundamentals',
    icon: '🔧',
    sections: [
      {
        heading: 'What is ROS 2?',
        content: 'ROS 2 (Robot Operating System 2) is an open-source middleware framework for building robot applications. It provides tools, libraries, and conventions for creating modular, distributed robotics software that can run on various hardware platforms.'
      },
      {
        heading: 'Core Concepts',
        content: 'ROS 2 uses a publish-subscribe architecture with Nodes (independent processes), Topics (data streams), Services (request-response communication), and Actions (long-running tasks with feedback). The Data Distribution Service (DDS) provides real-time, reliable communication between components.'
      },
      {
        heading: 'Key Features',
        content: 'ROS 2 supports real-time systems, improved security, better support for multi-robot systems, cross-platform compatibility (Linux, Windows, macOS), and native Python and C++ APIs. It builds on lessons from ROS 1 with better performance and production-readiness.'
      },
      {
        heading: 'Getting Started',
        content: 'Install ROS 2 from ros.org, create a workspace, define nodes that publish/subscribe to topics, use tf2 for coordinate transforms, and leverage packages like Nav2 for navigation, MoveIt for manipulation, and Gazebo for simulation.'
      }
    ]
  },
  '03-simulation': {
    title: 'Simulation Environments',
    icon: '🎮',
    sections: [
      {
        heading: 'Why Simulation?',
        content: 'Robot simulation enables safe, cost-effective testing before deploying to real hardware. It allows rapid iteration, testing edge cases, training reinforcement learning agents, and validating algorithms without risk of hardware damage or safety concerns.'
      },
      {
        heading: 'Gazebo',
        content: 'Gazebo is an open-source 3D robotics simulator with accurate physics (ODE, Bullet, Dart), sensor simulation (cameras, LiDAR, IMU), ROS integration, and support for complex environments. It\'s widely used in research and development for testing navigation, manipulation, and multi-robot systems.'
      },
      {
        heading: 'NVIDIA Isaac Sim',
        content: 'Isaac Sim is a photorealistic simulator built on NVIDIA Omniverse, offering GPU-accelerated physics, ray-traced rendering, synthetic data generation for AI training, and integration with Isaac ROS for perception. It excels at sim-to-real transfer and large-scale reinforcement learning.'
      },
      {
        heading: 'Other Tools',
        content: 'MuJoCo (fast physics for research), PyBullet (Python-based robotics), Webots (educational focus), and CoppeliaSim (versatile robot simulator) each serve different use cases from academic research to industrial applications.'
      }
    ]
  },
  '04-isaac': {
    title: 'NVIDIA Isaac Platform',
    icon: '🎯',
    sections: [
      {
        heading: 'Isaac Platform Overview',
        content: 'NVIDIA Isaac is a complete platform for robotics development, combining Isaac Sim (simulation), Isaac ROS (perception pipelines), Isaac Gym (RL training), and Isaac SDK (deployment tools). It leverages GPU acceleration for real-time performance.'
      },
      {
        heading: 'Isaac ROS',
        content: 'Hardware-accelerated ROS 2 packages for perception, including DNN inference, stereo depth, visual odometry, SLAM, and AprilTag detection. These packages run on Jetson or x86 with CUDA, achieving 10-100x speedups over CPU implementations.'
      },
      {
        heading: 'Isaac Gym',
        content: 'GPU-accelerated physics simulation for training RL policies with thousands of parallel environments. Used for training locomotion, manipulation, and multi-agent behaviors with PPO, SAC, and other RL algorithms at scale.'
      },
      {
        heading: 'Use Cases',
        content: 'Autonomous mobile robots (AMRs) in warehouses, manipulation for picking and assembly, humanoid robot training, agricultural robots, and autonomous vehicles. Isaac enables faster development cycles from simulation to deployment.'
      }
    ]
  },
  '05-vla': {
    title: 'Vision-Language-Action Systems',
    icon: '🧠',
    sections: [
      {
        heading: 'What are VLA Models?',
        content: 'Vision-Language-Action (VLA) models are multimodal AI systems that combine computer vision, natural language understanding, and robotic control into a single end-to-end model. They can perceive visual scenes, understand natural language instructions, and generate robot actions.'
      },
      {
        heading: 'Key Models',
        content: 'RT-1 and RT-2 (Google DeepMind) - transformer-based models trained on robot demonstrations. PaLM-E - 562B parameter embodied language model. OpenVLA - open-source 7B parameter VLA model. These models learn generalizable manipulation policies from large-scale datasets.'
      },
      {
        heading: 'How They Work',
        content: 'VLA models take visual observations (RGB images) and language instructions as input, process them through vision and language encoders, and output low-level robot actions (joint positions, gripper commands). They learn visuomotor policies that map perception directly to control.'
      },
      {
        heading: 'Impact',
        content: 'VLAs enable robots to follow natural language commands ("pick up the red cup"), generalize to new objects and scenarios, and leverage internet-scale vision-language data. They represent a shift toward foundation models for robotics, reducing the need for task-specific programming.'
      }
    ]
  }
};

export default function ModulePage({ params }: { params: { moduleId: string } }) {
  const content = moduleContent[params.moduleId];
  
  if (!content) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-8">
        <p>Module not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/">
          <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-8">
            <ArrowLeft size={20} />
            Back to Home
          </button>
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-6xl">{content.icon}</span>
            <h1 className="text-4xl font-bold text-gray-800">{content.title}</h1>
          </div>

          <div className="space-y-8">
            {content.sections.map((section: any, idx: number) => (
              <div key={idx} className="border-l-4 border-blue-500 pl-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                  {section.heading}
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 flex gap-4">
            <Link href="/lab" className="flex-1">
              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                Try Interactive Lab
              </button>
            </Link>
            <Link href="/chat" className="flex-1">
              <button className="w-full border-2 border-blue-600 text-blue-600 py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
                Ask AI Tutor
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
