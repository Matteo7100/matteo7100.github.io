// A project reference uses the same stable ID as its carousel card and detail page.
function projectEvidence(projectId, detail) {
  const project = PROJECTS.find(item => item.id === projectId);
  return {projectId, label: project.title, detail};
}

const SKILLS_DATA = {
  domains: [
    {
      id: "vision", label: "Perception & vision",
      skills: [
        {id: "rgbd", label: "RGB-D geometry", description: "I combine colour and depth to estimate where an object sits and which way it faces.",
          evidence: [projectEvidence("robotic-manipulation-perception", "I compared the measured dimensions and yaw of a rotated part with its known Gazebo geometry.")],
          related: ["opencv", "planning", "simulation"]},
        {id: "opencv", label: "OpenCV", description: "I extract a part’s visible boundary before turning image measurements into a pose estimate.",
          evidence: [projectEvidence("robotic-manipulation-perception", "The perception pipeline detects red parts and checks whether the depth measurements agree with the support plane.")],
          related: ["rgbd", "python"]},
        {id: "cnns", label: "Convolutional networks", description: "I use learned visual representations to connect camera observations with robotic manipulation.",
          evidence: [projectEvidence("vision-language-robotic-manipulation", "Our pipeline trained CLIPort on RGB-D demonstrations to predict pick and place locations.")],
          related: ["frameworks", "benchmarking"]},
        {id: "fusion", label: "Inertial sensor fusion", description: "I combine accelerometer and gyroscope measurements to interpret a wearable gesture.",
          evidence: [projectEvidence("robotics-lab-2", "Our group used a complementary filter and visualised the orientation estimate in a digital twin.")],
          related: ["embedded", "validation"]}
      ]
    },
    {
      id: "robotics", label: "Robotics & control",
      skills: [
        {id: "planning", label: "Motion planning", description: "I connect the estimated pose of a part to a pick-and-place sequence.",
          evidence: [projectEvidence("robotic-manipulation-perception", "I validated a Panda pick-and-place cycle in a simulated sorting cell using MoveIt 2.")],
          related: ["rgbd", "ros", "grounding"]},
        {id: "grounding", label: "Language grounding", description: "I compare what an instruction asks for with the actions available in the current scene.",
          evidence: [projectEvidence("vision-language-robotic-manipulation", "The saved notebook lets me inspect the language and affordance scores behind a proposed move.")],
          related: ["planning", "python"]},
        {id: "hover", label: "Dynamic modelling & control", description: "I assess a controller by how quickly it settles and how much error remains.",
          evidence: [projectEvidence("autonomous-quadrotor-control", "I modelled quadrotor dynamics for hover control and evaluated the learned policy across repeated simulated flights.")],
          related: ["rl", "simulation", "validation"]},
        {id: "embedded", label: "Embedded mechatronics", description: "I connect sensor measurements, actuator states and the physical motion they produce.",
          evidence: [projectEvidence("robotics-lab-2", "Our team combined an Arduino, a wearable IMU and a stepper-driven linear actuator, with end switches for homing.")],
          related: ["fusion", "validation"]}
      ]
    },
    {
      id: "learning", label: "Learning & optimisation",
      skills: [
        {id: "rl", label: "Reinforcement learning", description: "I train a control policy in simulation and inspect its behaviour in physical units.",
          evidence: [projectEvidence("autonomous-quadrotor-control", "I used PPO in PyTorch and evaluated hover performance on the saved policy.")],
          related: ["hover", "frameworks", "simulation"]},
        {id: "search", label: "Population-based search", description: "I compare how different search strategies train a neural network against a known target function.",
          evidence: [projectEvidence("bachelor-thesis", "I tested genetic, particle swarm and whale optimisation and compared the runtime and error across repeated runs.")],
          related: ["benchmarking", "python"]},
        {id: "bayes", label: "Bayesian optimisation", description: "I use Gaussian-process models to guide the tuning of PID gains and model masses for a Panda robot.",
          evidence: [projectEvidence("bayesian-optimization-robot-control", "Our study compared simultaneous and cascaded PID tuning after estimating the feedforward model masses.")],
          related: ["hover", "search", "benchmarking"]},
        {id: "benchmarking", label: "Model evaluation", description: "I choose metrics that match the task, from prediction error on a known function to transient and periodic tracking errors.",
          evidence: [projectEvidence("bachelor-thesis", "I compared test error with computational cost."), projectEvidence("bayesian-optimization-robot-control", "We compared tracking errors across tuning strategies and tested the controller from two starting poses.")],
          related: ["cnns", "search", "validation"]}
      ]
    },
    {
      id: "tools", label: "Software & simulation",
      skills: [
        {id: "ros", label: "ROS 2 & MoveIt 2", description: "I use a shared robot model and reference frames to connect perception, planning and execution.",
          evidence: [projectEvidence("robotic-manipulation-perception", "My ROS 2 Jazzy package brings the camera, Panda arm and MoveIt 2 motion pipeline into one cell.")],
          related: ["rgbd", "planning", "validation"]},
        {id: "simulation", label: "Gazebo & PyBullet", description: "I use simulation to compare a measurement or a policy with a known state.",
          evidence: [projectEvidence("robotic-manipulation-perception", "Gazebo provides the geometry for my perception checks."), projectEvidence("autonomous-quadrotor-control", "PyBullet is the environment for training and evaluating the quadrotor controller.")],
          related: ["hover", "rl"]},
        {id: "frameworks", label: "Deep learning frameworks", description: "My toolkit includes PyTorch, TensorFlow and Keras. My published examples cover visual manipulation and reinforcement learning for control.",
          evidence: [projectEvidence("vision-language-robotic-manipulation", "A CLIPort training pipeline for visual pick-and-place skills."), projectEvidence("autonomous-quadrotor-control", "An actor–critic policy for simulated hover.")],
          related: ["cnns", "rl", "python"]},
        {id: "python", label: "Python & engineering tools", description: "I use Python for experiments and keep my code in Git. My engineering toolkit also includes C++, Bash, Linux, Docker and MATLAB/Simulink.",
          evidence: [projectEvidence("bachelor-thesis", "My Python experiments vary optimisation parameters across repeated trials."), projectEvidence("vision-language-robotic-manipulation", "The notebook keeps the task, scoring logic and saved outputs together.")],
          related: ["search", "opencv"]},
        {id: "validation", label: "Testing & verification", description: "I check measured behaviour against a reference I can inspect.",
          evidence: [projectEvidence("robotic-manipulation-perception", "The repository includes unit tests and ROS checks for robot geometry and frame consistency."), projectEvidence("robotics-lab-2", "We compared the digital twin with the physical device in recorded hardware trials.")],
          related: ["benchmarking", "fusion", "ros"]}
      ]
    }
  ]
};
