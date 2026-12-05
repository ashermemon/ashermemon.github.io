import { hrefs } from "../routes";

export const skillGroups = [
  {
    id: "build",
    title: "skills",
    color: "blue",
    skills: [
      {
        name: "Figma",
        description:
          "I learned Figma in my Web Development 10 class and use it to design before developing for projects like Meal Mash, EyeType and the Maize app.",
      },
      {
        name: "React & React Native",
        description:
          "I use React Native for app development (Meal Mash), and use React for web apps like EyeType.",
      },
      {
        name: "VEX Robotics",
        description:
          "Programmer and notebooker for one of my school's robotics teams. Helped the team qualify for the provincial championship in Grade 11. I plan to compete again this year.",
      },
      {
        name: "AI",
        description:
          "I apply machine learning to my newer projects including fine-tuning the abbreviation expansion AI model for EyeType. I am also working on incorporating computer vision AI into Meal Mash with a pantry scan feature (snap a photo of the ingredients you have to add them).",
      },
      {
        name: "Unity",
        image: "unity.png",
        description: (
          <>
            I used to use Unity a lot for developing 2D platformer games. I
            recently got back into developing in Unity with{" "}
            <a className="u-link" href={hrefs.project("meow-or-never")}>
              Meow or Never
            </a>{" "}
            for a game jam!
          </>
        ),
      },
      {
        name: "Blender",
        image: "blender.png",
        description: (
          <>
            I learned Blender in a week and made a{" "}
            <a
              className="u-link"
              href="https://www.youtube.com/watch?v=PrsdolVF56Y"
              target="_blank"
              rel="noopener"
            >
              Youtube video
            </a>{" "}
            on it! I also made this scene recently for a Media Arts class
            assignment!
          </>
        ),
      },
    ],
  },
  {
    id: "languages",
    title: "languages",
    color: "green",
    skills: [
      {
        name: "Java",
        description:
          "I learned Java when doing some Minecraft modding when I was younger, and, more recently, through taking AP Computer Science.",
      },
      {
        name: "Python",
        description:
          "Python was the first language I learned, mostly to make games with PyGame.",
      },
      {
        name: "C++",
        description:
          "I've used C++ mostly for the CCC contest and for robotics programming (and Arduino).",
      },
      {
        name: "JavaScript",
        description:
          "Learned JavaScript along with HTML and CSS for Web Development 10 class. React and React Native are JavaScript libraries, so most of my projects now are written in JS.",
      },
    ],
  },
];
