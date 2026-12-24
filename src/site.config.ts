// Everything personal about the site lives here. Change it freely.
export const site = {
  name: 'Pana',
  url: 'https://pana.wang',
  // Shown over the headline video on the home page.
  tagline: 'Do Something When You Are Young !',

  headline: {
    // The ISS space timelapse from the old pana.wang home page. Set it to ''
    // to show the still picture below instead.
    video: 'https://sevenhua.oss-cn-beijing.aliyuncs.com/ISS%20Symphony%20-%20Timelapse%20of%20Earth%20from%20International%20Space%20Station%20-%204K.mp4',
    // Shown before the video loads, when the video is empty, and for readers
    // who turned on "reduce motion". Replace with your own picture if you like.
    poster: '/images/headline-poster.svg',
    // Loop only this part of the video, in seconds (as on the old home page).
    loopStart: 4,
    loopEnd: 232,
  },

  links: {
    github: 'https://github.com/Pana',
    oldBlog: 'http://blog.pana.wang',
  },

  // Topic tags shown under the intro on the home page.
  topics: ['rust', 'security', 'rpc', 'ai-agents', 'zk'],
};
