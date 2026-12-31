// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Peer-reviewed journal articles and IEEE conference publications by Md. Farhad Hossain on antenna design, 5G/mmWave, MIMO, and machine learning.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "News",
          description: "Latest academic updates, publications, conferences, and milestones of Md. Farhad Hossain at CUET.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum Vitae of Md. Farhad Hossain — education, academic positions, publications, awards, and technical skills at CUET.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Undergraduate courses and teaching materials by Md. Farhad Hossain at the Department of ETE, CUET — Electronics II, Electromagnetic Fields and Waves, and Digital Communication.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "post-a-post-with-image-galleries",
      
        title: "a post with image galleries",
      
      description: "this is what included image galleries could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/photo-gallery/";
        
      },
    },{id: "post-a-post-with-tabs",
      
        title: "a post with tabs",
      
      description: "this is what included tabs in a post could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/tabs/";
        
      },
    },{id: "post-a-post-with-typograms",
      
        title: "a post with typograms",
      
      description: "this is what included typograms code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/typograms/";
        
      },
    },{id: "post-a-post-that-can-be-cited",
      
        title: "a post that can be cited",
      
      description: "this is what a post that can be cited looks like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/post-citation/";
        
      },
    },{id: "post-a-post-with-pseudo-code",
      
        title: "a post with pseudo code",
      
      description: "this is what included pseudo code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/pseudocode/";
        
      },
    },{id: "post-a-post-with-code-diff",
      
        title: "a post with code diff",
      
      description: "this is how you can display code diffs",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/code-diff/";
        
      },
    },{id: "post-a-post-with-advanced-image-components",
      
        title: "a post with advanced image components",
      
      description: "this is what advanced image components could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/advanced-images/";
        
      },
    },{id: "post-a-post-with-vega-lite",
      
        title: "a post with vega lite",
      
      description: "this is what included vega lite code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/vega-lite/";
        
      },
    },{id: "post-a-post-with-geojson",
      
        title: "a post with geojson",
      
      description: "this is what included geojson code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/geojson-map/";
        
      },
    },{id: "post-a-post-with-echarts",
      
        title: "a post with echarts",
      
      description: "this is what included echarts code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/echarts/";
        
      },
    },{id: "post-a-post-with-chart-js",
      
        title: "a post with chart.js",
      
      description: "this is what included chart.js code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/chartjs/";
        
      },
    },{id: "post-a-post-with-tikzjax",
      
        title: "a post with TikZJax",
      
      description: "this is what included TikZ code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tikzjax/";
        
      },
    },{id: "post-a-post-with-bibliography",
      
        title: "a post with bibliography",
      
      description: "an example of a blog post with bibliography",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/post-bibliography/";
        
      },
    },{id: "post-a-post-with-jupyter-notebook",
      
        title: "a post with jupyter notebook",
      
      description: "an example of a blog post with jupyter notebook",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/jupyter-notebook/";
        
      },
    },{id: "post-a-post-with-custom-blockquotes",
      
        title: "a post with custom blockquotes",
      
      description: "an example of a blog post with custom blockquotes",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/custom-blockquotes/";
        
      },
    },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
      
        title: "a post with table of contents on a sidebar",
      
      description: "an example of a blog post with table of contents on a sidebar",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/sidebar-table-of-contents/";
        
      },
    },{id: "post-a-post-with-audios",
      
        title: "a post with audios",
      
      description: "this is what included audios could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/audios/";
        
      },
    },{id: "post-a-post-with-videos",
      
        title: "a post with videos",
      
      description: "this is what included videos could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/videos/";
        
      },
    },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
      
        title: "displaying beautiful tables with Bootstrap Tables",
      
      description: "an example of how to use Bootstrap Tables",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tables/";
        
      },
    },{id: "post-a-post-with-table-of-contents",
      
        title: "a post with table of contents",
      
      description: "an example of a blog post with table of contents",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/table-of-contents/";
        
      },
    },{id: "post-a-post-with-giscus-comments",
      
        title: "a post with giscus comments",
      
      description: "an example of a blog post with giscus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2022/giscus-comments/";
        
      },
    },{id: "post-a-post-with-redirect",
      
        title: "a post with redirect",
      
      description: "you can also redirect to assets like pdf",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/assets/pdf/example_pdf.pdf";
        
      },
    },{id: "post-a-post-with-diagrams",
      
        title: "a post with diagrams",
      
      description: "an example of a blog post with diagrams",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/diagrams/";
        
      },
    },{id: "post-a-distill-style-blog-post",
      
        title: "a distill-style blog post",
      
      description: "an example of a distill-style blog post and main elements",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/distill/";
        
      },
    },{id: "post-a-post-with-twitter",
      
        title: "a post with twitter",
      
      description: "an example of a blog post with twitter",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/twitter/";
        
      },
    },{id: "post-a-post-with-disqus-comments",
      
        title: "a post with disqus comments",
      
      description: "an example of a blog post with disqus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/disqus-comments/";
        
      },
    },{id: "post-a-post-with-math",
      
        title: "a post with math",
      
      description: "an example of a blog post with some math",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/math/";
        
      },
    },{id: "post-a-post-with-code",
      
        title: "a post with code",
      
      description: "an example of a blog post with some code",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/code/";
        
      },
    },{id: "post-a-post-with-images",
      
        title: "a post with images",
      
      description: "this is what included images could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/images/";
        
      },
    },{id: "post-a-post-with-formatting-and-links",
      
        title: "a post with formatting and links",
      
      description: "march &amp; april, looking forward to summer",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/formatting-and-links/";
        
      },
    },{id: "news-graduated-with-a-b-sc-in-electronics-and-telecommunication-engineering-from-cuet-awarded-the-merit-award-technical-scholarship-in-every-semester-and-achieved-a-gpa-of-4-00-4-00-in-two-consecutive-terms",
          title: 'Graduated with a B.Sc. in Electronics and Telecommunication Engineering from CUET. Awarded the...',
          description: "",
          section: "News",},{id: "news-joined-the-department-of-electronics-and-telecommunication-engineering-at-cuet-as-a-lecturer",
          title: 'Joined the Department of Electronics and Telecommunication Engineering at CUET as a Lecturer....',
          description: "",
          section: "News",},{id: "news-completed-the-five-course-deep-learning-specialization-on-coursera",
          title: 'Completed the five-course Deep Learning Specialization on Coursera.',
          description: "",
          section: "News",},{id: "news-promoted-to-assistant-professor-in-the-department-of-electronics-and-telecommunication-engineering-at-chittagong-university-of-engineering-and-technology-cuet",
          title: 'Promoted to Assistant Professor in the Department of Electronics and Telecommunication Engineering at...',
          description: "",
          section: "News",},{id: "news-three-journal-articles-were-published-in-the-international-journal-of-electrical-and-computer-engineering-ijece-vol-14-2024-covering-sub-6-ghz-5g-beam-steering-beam-switching-microstrip-patch-array-antennas-and-x-band-dual-circularly-polarized-arrays",
          title: 'Three journal articles were published in the International Journal of Electrical and Computer...',
          description: "",
          section: "News",},{id: "news-five-papers-were-presented-at-iccit-2024-spanning-5g-mmwave-mimo-antennas-antipodal-vivaldi-antennas-for-industrial-iot-polarization-reconfigurable-patch-antennas-bengali-question-generation-and-bilingual-sarcasm-detection",
          title: 'Five papers were presented at ICCIT 2024, spanning 5G mmWave MIMO antennas, antipodal...',
          description: "",
          section: "News",},{id: "news-completed-my-m-sc-in-electronics-and-telecommunication-engineering-at-cuet-december-2024-my-thesis-machine-learning-assisted-beam-steering-microstrip-patch-array-antenna-design-supervised-by-prof-dr-md-azad-hossain-is-archived-in-the-cuet-institutional-repository",
          title: 'Completed my M.Sc. in Electronics and Telecommunication Engineering at CUET (December 2024). My...',
          description: "",
          section: "News",},{id: "news-five-papers-were-presented-at-ecce-2025-cuet-chattogram-including-first-author-work-on-performance-analysis-of-machine-learning-models-for-predicting-return-loss-in-5g-microstrip-patch-array-antenna-design-and-collaborations-in-pixelated-antennas-mimo-radar-antennas-satellite-segmentation-and-skin-lesion-classification",
          title: 'Five papers were presented at ECCE 2025 (CUET, Chattogram), including first-author work on...',
          description: "",
          section: "News",},{id: "news-our-paper-on-a-dual-band-quad-port-d-shaped-slot-mimo-antenna-array-for-k-and-ka-bands-application-was-presented-at-ieee-compas-2025",
          title: 'Our paper on a Dual Band Quad-port D-shaped Slot MIMO Antenna Array for...',
          description: "",
          section: "News",},{id: "news-two-papers-on-5g-mmwave-ka-band-and-mimo-metamaterial-antennas-were-presented-at-iccit-2025-and-one-paper-on-an-ml-driven-super-wideband-antenna-was-presented-at-wiecon-ece-2025-in-cox-s-bazar-bangladesh",
          title: 'Two papers on 5G mmWave/Ka-band and MIMO metamaterial antennas were presented at ICCIT...',
          description: "",
          section: "News",},{id: "news-three-papers-co-authored-at-cuet-were-presented-at-the-2026-ieee-2nd-international-conference-on-quantum-photonics-artificial-intelligence-amp-amp-networking-qpain-in-chattogram-bangladesh-covering-tri-band-x-band-radar-antennas-wi-fi-7-multiband-antennas-and-90-nm-cmos-vlsi-adders",
          title: 'Three papers co-authored at CUET were presented at the 2026 IEEE 2nd International...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teaching-ete-305-amp-306-digital-communication",
          title: 'ETE 305 &amp;amp; 306 – Digital Communication',
          description: "Theory and sessional lab covering sampling, PCM, line coding, digital modulation (ASK/PSK/FSK/QAM), BER, and spread spectrum at CUET.",
          section: "Teaching",handler: () => {
              window.location.href = "/teaching/dcom/";
            },},{id: "teaching-ete-201-electronics-ii",
          title: 'ETE 201 – Electronics II',
          description: "Core undergraduate analog electronics course covering BJT/FET frequency response, power amplifiers, op-amps, active filters, and IC 555 circuits at CUET.",
          section: "Teaching",handler: () => {
              window.location.href = "/teaching/electronicsII/";
            },},{id: "teaching-ete-207-electromagnetic-fields-and-waves",
          title: 'ETE 207 – Electromagnetic Fields and Waves',
          description: "Core undergraduate course on vector calculus, electrostatics, magnetostatics, Maxwell&#39;s equations, and EM wave propagation at CUET.",
          section: "Teaching",handler: () => {
              window.location.href = "/teaching/emf/";
            },},{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/farhadete13", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0001-6436-7483", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Md-Hossain-118/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=PHHjMc0AAAAJ", "_blank");
        },
      },{
        id: 'social-scopus',
        title: 'Scopus',
        section: 'Socials',
        handler: () => {
          window.open("https://www.scopus.com/authid/detail.uri?authorId=57946229500", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
