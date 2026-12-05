export const imageUrl = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export const videoUrl = (file) => `${import.meta.env.BASE_URL}videos/${file}`;

// The media entry shown on a project's card: an explicit cover image, or the first gallery item
// (which may be an image `{ src }` or a looping video `{ video }`).
export const coverMedia = (project) =>
  project.cover ? { src: project.cover } : project.images[0];
