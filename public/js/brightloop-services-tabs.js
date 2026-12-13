(function () {
  "use strict";

  var imageBase = "?auto=format&fit=crop&q=80";
  var services = {
    web: {
      title: "Web Development That Feels Like a Business System",
      desc: "Fast, scalable websites shaped around your customer journey, internal workflow, and long-term growth goals.",
      tags: ["Strategy", "UX Flow", "Build", "Launch"],
      metric: ["42%", "Faster Launch"],
      images: [
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c" + imageBase + "&w=900",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085" + imageBase + "&w=600",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71" + imageBase + "&w=600"
      ],
      alts: ["Real team working with laptops", "Real web development workspace", "Real analytics dashboard"],
      strips: [
        ["product", "Product Design", "Clear UX before code", "https://images.unsplash.com/photo-1552664730-d307ca884978" + imageBase + "&w=300"],
        ["marketing", "Digital Marketing", "Trackable growth loops", "https://images.unsplash.com/photo-1460925895917-afdab827c52f" + imageBase + "&w=300"],
        ["app", "App Development", "Reliable user workflows", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3" + imageBase + "&w=300"]
      ]
    },
    database: {
      title: "Database Security With Practical Risk Control",
      desc: "Protect customer data, tighten access, and monitor weak points before they interrupt your operations.",
      tags: ["Access", "Backup", "Audit", "Recovery"],
      metric: ["24/7", "Monitoring"],
      images: [
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31" + imageBase + "&w=900",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b" + imageBase + "&w=600",
        "https://images.unsplash.com/photo-1518770660439-4636190af475" + imageBase + "&w=600"
      ],
      alts: ["Secure server infrastructure", "Cybersecurity monitoring screen", "Data protection circuit hardware"],
      strips: [
        ["web", "Web Development", "Secure launch stack", "https://images.unsplash.com/photo-1498050108023-c5249f4df085" + imageBase + "&w=300"],
        ["app", "App Development", "Protected app flows", "https://images.unsplash.com/photo-1551650975-87deedd944c3" + imageBase + "&w=300"],
        ["seo", "SEO Optimization", "Clean technical base", "https://images.unsplash.com/photo-1460925895917-afdab827c52f" + imageBase + "&w=300"]
      ]
    },
    app: {
      title: "App Development For Reliable User Workflows",
      desc: "Build web and mobile app experiences that make daily work easier, faster, and easier to scale.",
      tags: ["Prototype", "API", "Testing", "Release"],
      metric: ["3x", "Workflow Speed"],
      images: [
        "https://images.unsplash.com/photo-1551650975-87deedd944c3" + imageBase + "&w=900",
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c" + imageBase + "&w=600",
        "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6" + imageBase + "&w=600"
      ],
      alts: ["Mobile application interface work", "Smartphone app screen review", "App development devices on desk"],
      strips: [
        ["product", "Product Design", "User-first interface", "https://images.unsplash.com/photo-1552664730-d307ca884978" + imageBase + "&w=300"],
        ["database", "Database Security", "Safe data handling", "https://images.unsplash.com/photo-1558494949-ef010cbdcc31" + imageBase + "&w=300"],
        ["marketing", "Digital Marketing", "Launch with traction", "https://images.unsplash.com/photo-1460925895917-afdab827c52f" + imageBase + "&w=300"]
      ]
    },
    seo: {
      title: "SEO Optimization That Builds Search Momentum",
      desc: "Improve technical health, content structure, and search visibility with changes your team can maintain.",
      tags: ["Audit", "Content", "Speed", "Tracking"],
      metric: ["68%", "More Reach"],
      images: [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f" + imageBase + "&w=900",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71" + imageBase + "&w=600",
        "https://images.unsplash.com/photo-1533750349088-cd871a92f312" + imageBase + "&w=600"
      ],
      alts: ["SEO analytics dashboard", "Search performance reporting", "Organic growth chart review"],
      strips: [
        ["web", "Web Development", "Fast technical base", "https://images.unsplash.com/photo-1498050108023-c5249f4df085" + imageBase + "&w=300"],
        ["marketing", "Digital Marketing", "Campaign visibility", "https://images.unsplash.com/photo-1460925895917-afdab827c52f" + imageBase + "&w=300"],
        ["product", "Product Design", "Clear content flow", "https://images.unsplash.com/photo-1552664730-d307ca884978" + imageBase + "&w=300"]
      ]
    },
    product: {
      title: "Product Design That Makes Decisions Clear",
      desc: "Map the user journey, remove confusion, and turn your idea into screens that are ready to build.",
      tags: ["Research", "Wireframe", "UI System", "Handoff"],
      metric: ["35%", "Less Rework"],
      images: [
        "https://images.unsplash.com/photo-1552664730-d307ca884978" + imageBase + "&w=900",
        "https://images.unsplash.com/photo-1559028012-481c04fa702d" + imageBase + "&w=600",
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0" + imageBase + "&w=600"
      ],
      alts: ["Product design planning session", "Interface wireframe sketches", "Design collaboration workshop"],
      strips: [
        ["web", "Web Development", "Build-ready screens", "https://images.unsplash.com/photo-1498050108023-c5249f4df085" + imageBase + "&w=300"],
        ["app", "App Development", "Usable product flows", "https://images.unsplash.com/photo-1551650975-87deedd944c3" + imageBase + "&w=300"],
        ["seo", "SEO Optimization", "Clear page structure", "https://images.unsplash.com/photo-1460925895917-afdab827c52f" + imageBase + "&w=300"]
      ]
    },
    marketing: {
      title: "Digital Marketing With Trackable Growth Loops",
      desc: "Connect content, campaigns, and analytics so every growth move is easier to measure and improve.",
      tags: ["Campaigns", "Funnels", "Analytics", "Leads"],
      metric: ["58%", "Lead Lift"],
      images: [
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd" + imageBase + "&w=900",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f" + imageBase + "&w=600",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71" + imageBase + "&w=600"
      ],
      alts: ["Digital marketing campaign planning", "Growth analytics on laptop", "Performance dashboard for lead tracking"],
      strips: [
        ["seo", "SEO Optimization", "Search-driven growth", "https://images.unsplash.com/photo-1460925895917-afdab827c52f" + imageBase + "&w=300"],
        ["web", "Web Development", "Conversion-ready pages", "https://images.unsplash.com/photo-1498050108023-c5249f4df085" + imageBase + "&w=300"],
        ["product", "Product Design", "Better customer paths", "https://images.unsplash.com/photo-1552664730-d307ca884978" + imageBase + "&w=300"]
      ]
    }
  };

  function setImage(image, src, alt) {
    if (!image) return;
    image.src = src;
    image.alt = alt;
  }

  function renderTags(target, tags) {
    if (!target) return;
    target.innerHTML = tags.map(function (tag) {
      return "<span>" + tag + "</span>";
    }).join("");
  }

  function renderStrips(root, strips) {
    var wrap = root.querySelector(".service-summary-strips");
    if (!wrap) return;
    wrap.innerHTML = strips.map(function (strip) {
      return [
        '<button class="service-strip" type="button" data-service-tab="' + strip[0] + '">',
        '<img src="' + strip[3] + '" alt="' + strip[1] + '">',
        "<span><strong>" + strip[1] + "</strong><small>" + strip[2] + "</small></span>",
        "</button>"
      ].join("");
    }).join("");
  }

  function activate(root, key) {
    var data = services[key] || services.web;

    root.querySelectorAll("[data-service-tab]").forEach(function (button) {
      var isActive = button.getAttribute("data-service-tab") === key;
      button.classList.toggle("active", isActive);
      if (button.classList.contains("rail-item")) {
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
      }
    });

    root.querySelector("[data-service-title]").textContent = data.title;
    root.querySelector("[data-service-desc]").textContent = data.desc;
    renderTags(root.querySelector("[data-service-tags]"), data.tags);
    root.querySelector("[data-service-metric-value]").textContent = data.metric[0];
    root.querySelector("[data-service-metric-label]").textContent = data.metric[1];
    setImage(root.querySelector("[data-service-main-image]"), data.images[0], data.alts[0]);
    setImage(root.querySelector("[data-service-side-image-one]"), data.images[1], data.alts[1]);
    setImage(root.querySelector("[data-service-side-image-two]"), data.images[2], data.alts[2]);
    renderStrips(root, data.strips);
  }

  document.querySelectorAll(".brightloop-home-services").forEach(function (root) {
    root.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-service-tab]");
      if (!trigger || !root.contains(trigger)) return;
      event.preventDefault();
      activate(root, trigger.getAttribute("data-service-tab"));
    });
  });
})();
