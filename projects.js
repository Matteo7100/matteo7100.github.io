// Projects in the order shown on the project board.
const PROJECTS = [
  {
    "id": "vision-language-robotic-manipulation",
    "topic": "Physical AI",
    "title": "Grounding Language in Robotic Affordances",
    "preview": "assets/saycan-sequence.png",
    "previewAlt": "Overhead and perspective views of the simulated table with a red block and a blue block.",
    "description": "I explored how natural-language instructions can guide a simulated robot by combining language-model planning with learned pick-and-place skills, according to the SayCan model developed by Google researcher.",
    "technologies": [
      "Python",
      "SayCan",
      "CLIPort",
      "PyBullet"
    ],
    "problem": "Understanding an instruction is only part of a robotic task: the system must also identify suitable objects, select an executable action and control the resulting movement.",
    "objective": "Connect language-based task planning with robotic manipulation, extending a SayCan-based pipeline to new object configurations and placement orientations.",
    "contribution": "As part of the project team, I worked on a Python simulation pipeline spanning demonstration generation, CLIPort training and the integration of task planning with robot control.",
    "approach": "The planner ranked candidate actions by combining language and affordance scores. CLIPort learned pick and place locations from scripted RGB-D demonstrations in PyBullet. The project also explored fixed gripper rotation during placement and filtered training demonstrations using position and orientation checks.",
    "results": "The documented simulations show object repositioning, learned pick-and-place heatmaps and comparisons between candidate-action scores. Successful movements and failed manipulation attempts provided concrete examples for examining the connection between planning and execution.",
    "learning": "I learned to assess instruction interpretation, action selection and physical execution separately. A plausible plan still needs a suitable manipulation policy, and a completed movement must be checked against the original goal.",
    "resources": [
      {
        "label": "GitHub repository",
        "url": "https://github.com/Matteo7100/SayCan-project"
      },
      {
        "label": "Notebook and saved run",
        "url": "https://github.com/Matteo7100/SayCan-project/blob/a9b5202b77c288d1762d10376e7a840c1c87c1cc/saycan_training.ipynb"
      }
    ],
    "previewLabel": "Notebook views"
  },
  {
    "id": "autonomous-quadrotor-control",
    "topic": "Reinforcement Learning",
    "title": "Autonomous Quadrotor Control",
    "preview": "assets/falco-evaluation.webp",
    "previewAlt": "Quadrotor evaluation trajectories showing distance to the hover target over time.",
    "description": "I developed a reinforcement learning pipeline for quadrotor hover control, combining simulated motor dynamics, wind disturbances and evaluation through physical performance metrics.",
    "technologies": [
      "PyTorch",
      "Stable-Baselines3",
      "PPO",
      "Gymnasium",
      "PyBullet"
    ],
    "problem": "Simplified physics can hide weaknesses in a learned controller, while a high reward does not necessarily mean stable hovering. I needed to assess precision, recovery and robustness under varied simulated conditions.",
    "objective": "Train a quadrotor to recover and maintain hover from perturbed airborne states through direct control of its four motors, then evaluate its behaviour using measurable control criteria.",
    "contribution": "I worked on quadrotor modelling and reinforcement learning with AEA-FALCO. I extended the simulation with rotor-position forces, reaction torques, motor response dynamics, aerodynamic drag, correlated wind and physical parameter randomisation. I also implemented a shared-world multibody backend, automated evaluation and an offline KPI dashboard.",
    "approach": "I trained a tanh-bounded actor-critic policy using PPO from Stable-Baselines3, with curriculum learning and eight simulation environments. Physics runs at 250 Hz and control at 50 Hz. I benchmarked serial, subprocess and shared-world multibody backends, then evaluated the saved policy on separate test seeds across nominal, randomised and stress scenarios. Stress tests combine stronger wind with observation noise.",
    "results": "After 1,001,472 training transitions, the policy achieved successful hover in 30/30 nominal episodes, 30/30 randomised episodes and 28/30 stress episodes. All 90 episodes completed without a simulated crash. Mean steady-state position error was 5.89 cm, 8.88 cm and 12.66 cm respectively, measured over the final five seconds. An environment-only benchmark reached approximately 6,758 transitions per second with eight subprocess environments. These results cover one training seed and simulation testing.",
    "learning": "Separating survival from successful hover made the evaluation more informative than reward alone. I also learned to distinguish internally consistent simulation from physically calibrated modelling: geometry, inertia, actuator coefficients and sensor assumptions still require experimental validation before transferring the controller to hardware.",
    "resources": [
      {
        "label": "GitHub repository",
        "url": "https://github.com/Matteo7100/Drone-Falco-Reinforcement-Learning"
      }
    ],
    "previewLabel": "Simulation evaluation"
  },
  {
    "id": "robotic-manipulation-perception",
    "topic": "Robotics",
    "status": "ON GOING",
    "title": "RoboCell · Manipulation & Perception",
    "preview": "assets/robocell-simulation.webp",
    "previewAlt": "Gazebo simulation of the RoboCell workspace, showing the Panda robot beside the work table with a red block and an open red sorting bin.",
    "description": "I am developing an autonomous robotic cell for pick-and-place tasks with scattered and overlapping objects, using vision to estimate each object's position and orientation and adapt the robot's grasp accordingly.",
    "technologies": [
      "ROS 2",
      "MoveIt 2",
      "Gazebo",
      "OpenCV"
    ],
    "problem": "Scattered and overlapping objects make localisation and grasping difficult: the vision algorithm must identify individual objects and estimate their position and orientation, even when parts of the scene are hidden.",
    "objective": "Develop a robotic cell that autonomously performs pick-and-place operations in a cluttered workspace, adapting the robot's grasp to the object position and orientation estimated by the vision algorithm.",
    "contribution": "I implemented RGB-D localisation and estimates of object orientation and size. I also validated a pick-and-place cycle for the simulated Panda cell.",
    "approach": "I compared RGB-D perception using traditional computer vision with a deep learning approach for identifying objects and estimating their pose. The current implementation uses OpenCV and depth measurements to reconstruct geometry in the world frame, checking object boundaries against the support plane and flagging uncertain measurements. Implementing the deep learning algorithm is the next step.",
    "results": "In a documented Gazebo test, an 80 × 40 × 30 mm part rotated to 120° measured 79.98 × 39.98 × 30.00 mm, with a yaw estimate of 119.98°. These figures describe that simulated test case.",
    "learning": "A hidden support changed how I judged the depth estimate. An explicit uncertainty flag keeps a questionable measurement from being treated as a reliable grasp target.",
    "resources": [
      {
        "label": "GitHub repository and measurements",
        "url": "https://github.com/Matteo7100/RoboCell"
      },
      {
        "label": "Project guide",
        "url": "https://github.com/Matteo7100/RoboCell/blob/7cee15014b2b66e6f5f075eec5f3edc6f4da73c8/GUIDA-PROGETTO.md"
      }
    ],
    "previewLabel": "Gazebo simulation"
  },
  {
    "id": "bachelor-thesis",
    "topic": "Machine learning",
    "title": "Toward AI-Assisted Discoveries in Science",
    "preview": "assets/bachelor-thesis.webp",
    "previewAlt": "Two plots from my bachelor’s thesis comparing iteration count with runtime and mean squared error.",
    "description": "Developed in collaboration with ANPLab, my bachelor’s thesis explored how GANs and metaheuristc optimization could support scientific research, starting from equation generation toward discovery new algebraic properties.",
    "technologies": [
      "GANs",
      "Metaheuristic optimization",
      "Symbolic regression",
      "TensorFlow"
    ],
    "problem": "Scientific discovery requires exploring vast spaces of possible hypotheses. For algebraic expressions, the number of operator and variable combinations grows rapidly, making exhaustive equation generation increasingly expensive and motivating methods that can guide the search.",
    "objective": "Explore the use of GANs and nature-inspired optimization to generate meaningful equations, as an initial step toward neural networks learning properties such as associativity, commutativity and distributivity.",
    "contribution": "I implemented and compared Genetic Algorithm, Particle Swarm Optimization and Whale Optimization Algorithm in Python. My thesis also examined neural networks, GANs and symbolic regression, and documented an exploratory case study on generating algebraic expressions and equations.",
    "approach": "The equation-generation study used prefix notation to encode operators and operands, with cost-function penalties to enforce valid outputs and encourage sequence diversity. It also explored exhaustive generation and evaluation of candidate equations. Separately, I benchmarked the three optimizers on a neural network approximating the sphere function, varying iteration count, population size and search range, with 100 repetitions per analysis and optimizer.",
    "results": "The generative approach produced valid expression sequences, and changes to the cost function improved output diversity, although generating true equations directly and learning algebraic properties remained open goals. In the separate sphere-function benchmark, the search-range experiment yielded mean squared errors of 6.27 for WOA, 17.47 for PSO and 31.11 for GA, as reported in Table 3.4.",
    "learning": "I learned to distinguish valid expression generation, equation verification and the inference of general algebraic properties. The work also showed me how cost-function design, output diversity and optimization choices influence progress toward a scientific learning objective.",
    "resources": [
      {
        "label": "Source code",
        "url": "https://github.com/Matteo7100/Bachelor-thesis-project"
      },
      {
        "label": "Thesis manuscript · PDF",
        "url": "https://github.com/Matteo7100/Bachelor-thesis-project/blob/main/Tesi_Albini_Matteo.pdf"
      },
      {
        "label": "ANPLab · Laboratory of Applied Nuclear Physics",
        "url": "https://anplab.unibs.it/theses.html"
      }
    ],
    "previewLabel": "Thesis figure"
  },
  {
    "id": "bayesian-optimization-robot-control",
    "topic": "Machine learning",
    "title": "Bayesian Optimization for Robot Control",
    "preview": "assets/bayesian-optimization-tracking.webp",
    "previewAlt": "Joint position tracking errors for the simulated Panda arm from its original and fully extended starting poses, using cascaded PID tuning.",
    "description": "I used Bayesian optimization to estimate model masses and tune PID controllers for a seven-joint Panda arm, comparing simultaneous and cascaded tuning in simulation.",
    "technologies": [
      "Bayesian optimization",
      "Gaussian processes",
      "PID control",
      "Robot dynamics"
    ],
    "problem": "Dynamic coupling between the Panda arm's seven joints and inaccurate model masses make trajectory tracking difficult. Searching for all 21 PID gains at once also creates a large optimization problem in which a change at one joint affects the others.",
    "objective": "Improve joint position and velocity tracking by tuning PID feedback gains and the model masses used by the feedforward controller, then compare performance across different starting poses.",
    "contribution": "As part of a three-person academic team, I worked on the Bayesian optimization study for the Franka Emika Panda, comparing controller tuning strategies and co-authoring the report on mass estimation, tracking performance and tests from different initial configurations.",
    "approach": "We used a Gaussian-process surrogate with an ARD Matérn-5/2 kernel and expected-improvement-plus acquisition for deterministic simulations. The cost combined mean and peak position and velocity errors with a stability penalty. After a baseline with fixed masses, we estimated model masses using feedforward control alone, then compared simultaneous tuning of all PID gains with seven successive joint-wise optimization stages. Both strategies used the same estimated masses and sinusoidal reference trajectories.",
    "results": "With estimated masses, the report records a maximum position error of 0.92° for simultaneous PID tuning. In the periodic tracking comparison, cascaded tuning reduced the dominant error oscillation from about 0.90° to 0.60° (about 33%) and reached the periodic regime within roughly 0.3 s. Tests from the original and fully extended starting poses produced similar error traces. These are simulation results.",
    "learning": "I learned how model estimation and controller tuning influence each other, and how dividing a large parameter search into successive stages can improve tracking. Comparing transients, periodic errors and different starting poses gave a fuller assessment than a single optimization score.",
    "resources": [
      {
        "label": "GitHub repository",
        "url": "https://github.com/Umberraiz/Bombardini-Gusini"
      },
      {
        "label": "Technical report · PDF",
        "url": "assets/bayesian-optimization-report.pdf"
      }
    ],
    "previewLabel": "Simulated tracking"
  },
  {
    "id": "robotics-lab-2",
    "topic": "Robotics",
    "title": "Gesture-Controlled Linear Actuator",
    "preview": "assets/lab2-digital-twin.webp",
    "previewAlt": "Processing digital twin from our robotics lab report, showing a 3D orientation view and live sensor traces.",
    "description": "I develop a wearable human augmentation prototype that turns a forearm roll gesture into a button press using an Arduino-controlled actuator, with a Processing digital twin for live orientation tracking.",
    "technologies": [
      "Arduino",
      "C++",
      "IMU sensor fusion",
      "Processing"
    ],
    "problem": "Translating arm motion into a mechanical action required rejecting brief motion spikes, limiting repeated triggers and keeping a stepper-driven slider within its travel limits. Sensor bias and an unknown starting position also required calibration before use.",
    "objective": "Use a wearable IMU to trigger a single-axis button-push sequence from a deliberate roll gesture, then monitor orientation, gesture events and actuator step position through a live interface.",
    "contribution": "I worked in a four-person team at Instituto Superior Técnico, contributing to the embedded sensing and control pipeline and the Processing visualization, and co-authoring the report on system integration and hardware tests.",
    "approach": "Our C++ firmware on Arduino Uno read the ICM20600 over I2C, calibrated gyroscope bias for two seconds and fused accelerometer and gyroscope data with a complementary filter (alpha = 0.98). A gesture required |roll| > 90° for 120 ms, with a 700 ms refractory interval. Homing against two limit switches measured the slider travel and established its centre. A NEMA 17 stepper with a DRV8825 driver then advanced the slider by 200 steps toward the button, held for 1.5 seconds and returned to the centre, checking the relevant limit switch during each movement.",
    "results": "The report's hardware trials document the full gesture-to-button-press sequence and live IMU tracking in Processing. The interface combined a 3D board model, roll/pitch/yaw plots and serial diagnostics, using a nominal 50 Hz CSV stream. Pitch served only for monitoring; yaw was integrated on the laptop and showed drift.",
    "learning": "I learned how sensor calibration, temporal gesture validation and homing work together in a physical interface. The prototype also highlighted practical limits: fixed thresholds were tuned to the current user and sensor mounting, yaw lacked an absolute reference, and constant step timing left room for smoother motion with acceleration ramps.",
    "resources": [
      {
        "label": "Code and project documentation",
        "url": "https://github.com/Matteo7100/Robotics_lab2"
      },
      {
        "label": "Recorded hardware demonstration",
        "url": "https://github.com/Matteo7100/Robotics_lab2/blob/main/Videos/gesture%2Bdigital_twin.mp4"
      },
      {
        "label": "Technical report · PDF",
        "url": "https://github.com/Matteo7100/Robotics_lab2/blob/main/Robotics_Lab2_REPORT.pdf"
      },
      {
        "label": "Digital twin source",
        "url": "https://github.com/Matteo7100/Robotics_lab2/blob/main/CODE/digital_twin.pde"
      }
    ],
    "previewLabel": "Digital Twin"
  }
];
