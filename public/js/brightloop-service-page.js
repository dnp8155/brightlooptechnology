(function () {
  "use strict";

  var catalog = {
    development: {
      icon: "fa-solid fa-pen-ruler",
      label: "Development & Design",
      title: "Build-ready digital products",
      desc: "Launch-ready interfaces, applications, and custom platforms for growing businesses.",
      noteTitle: "Development ready",
      noteCopy: "Web, app, UI/UX, and custom software work planned around launch and scale.",
      stats: ["4", "Launch-ready", "Design + Build"],
      tags: ["Websites", "E-commerce", "Mobile Apps", "UI/UX", "CRM", "ERP"],
      services: [
        ["fa-solid fa-globe", "Web Application Development", "Custom websites, e-commerce, portals", ["Custom Websites", "E-commerce", "Portals"]],
        ["fa-solid fa-mobile-screen-button", "Mobile App Development", "Android, iOS, cross-platform apps", ["Android", "iOS", "Cross-Platform"]],
        ["fa-solid fa-object-group", "UI/UX Designing", "Wireframing, prototyping, brand identity", ["Wireframes", "Prototypes", "Brand Identity"]],
        ["fa-solid fa-layer-group", "Custom Software & SaaS Development", "CRM, ERP, billing software", ["CRM", "ERP", "Billing Software"]]
      ]
    },
    cloud: {
      icon: "fa-solid fa-server",
      label: "Cloud & Infrastructure",
      title: "Stable infrastructure for serious products",
      desc: "Cloud setup, DevOps workflows, database architecture, security, and migration support.",
      noteTitle: "Cloud foundation",
      noteCopy: "Hosting, DevOps, database, migration, security, and monitoring for stable systems.",
      stats: ["3", "Reliable cloud", "Deploy + Secure"],
      tags: ["AWS", "Google Cloud", "Azure", "CI/CD", "Docker", "Database Security"],
      services: [
        ["fa-solid fa-cloud", "Cloud Services", "AWS, Google Cloud, Azure management and migration", ["AWS", "Google Cloud", "Azure"]],
        ["fa-solid fa-gears", "DevOps & Automation", "CI/CD pipelines, server management", ["CI/CD", "Servers", "Automation"]],
        ["fa-solid fa-database", "Database Management", "Architecture, security, cloud backends", ["Security", "Backends", "Architecture"]]
      ]
    },
    "ai-tech": {
      icon: "fa-solid fa-brain",
      label: "Next-Gen & AI Tech",
      title: "Automation and AI for smarter operations",
      desc: "AI integrations, chatbots, data processors, and connected hardware-software workflows.",
      noteTitle: "AI and automation",
      noteCopy: "AI integrations, chatbots, data processors, and IoT workflows for smarter operations.",
      stats: ["2", "Automation", "Integrate + Improve"],
      tags: ["Chatbots", "Gen-AI", "Data Processors", "IoT", "Sensors", "Automation"],
      services: [
        ["fa-solid fa-wand-magic-sparkles", "Artificial Intelligence & Gen-AI", "AI integration, chatbots, data processors", ["Chatbots", "Gen-AI", "Processors"]],
        ["fa-solid fa-microchip", "IoT & Automation Services", "Industrial and agricultural hardware-software integration", ["IoT", "Sensors", "Automation"]]
      ]
    },
    growth: {
      icon: "fa-solid fa-chart-line",
      label: "Digital Marketing & Growth",
      title: "Growth systems built around measurable leads",
      desc: "Search visibility, lead generation, performance campaigns, and platform optimization.",
      noteTitle: "Growth engine",
      noteCopy: "SEO, B2B optimization, ads, social, and reporting focused on qualified leads.",
      stats: ["3", "Qualified leads", "Optimize + Report"],
      tags: ["Global SEO", "Local SEO", "GBP", "Directories", "Google Ads", "Meta Ads"],
      services: [
        ["fa-solid fa-magnifying-glass-chart", "Search Engine Optimization", "Global SEO, local SEO, Google Business Profile", ["Global SEO", "Local SEO", "GBP"]],
        ["fa-solid fa-network-wired", "B2B Platform Optimization", "Lead generation, directory ranking", ["Leads", "Ranking", "Directories"]],
        ["fa-solid fa-bullseye", "Performance Marketing", "Google Ads, Meta Ads, social media management", ["Google Ads", "Meta Ads", "Social"]]
      ]
    },
    support: {
      icon: "fa-solid fa-screwdriver-wrench",
      label: "Support & Maintenance",
      title: "Keep systems reliable after launch",
      desc: "Ongoing improvements, bug fixes, architecture planning, troubleshooting, and team training.",
      noteTitle: "Long-term support",
      noteCopy: "Bug fixes, updates, consulting, troubleshooting, and training after launch.",
      stats: ["2", "Continuity", "Maintain + Train"],
      tags: ["Updates", "Bug Fixes", "Consulting", "Support", "Training", "Troubleshooting"],
      services: [
        ["fa-solid fa-screwdriver-wrench", "Application Maintenance", "Bug fixing, regular updates", ["Bug Fixes", "Updates", "Enhancements"]],
        ["fa-solid fa-headset", "IT Consulting & Tech Support", "Architecture planning, corporate training", ["Consulting", "Training", "Support"]]
      ]
    }
  };

  function renderTags(target, tags) {
    if (!target) return;
    target.innerHTML = tags.map(function (tag) {
      return "<span>" + tag + "</span>";
    }).join("");
  }

  function renderCards(target, services) {
    if (!target) return;
    target.innerHTML = services.map(function (service) {
      var tags = (service[3] || []).map(function (tag) {
        return "<em>" + tag + "</em>";
      }).join("");
      return [
        '<article class="service-focus-card">',
        '<i class="' + service[0] + '"></i>',
        "<div>",
        "<h3>" + service[1] + "</h3>",
        "<p>" + service[2] + "</p>",
        "<span>" + tags + "</span>",
        "</div>",
        '<b><i class="fa-solid fa-check"></i></b>',
        "</article>"
      ].join("");
    }).join("");
  }

  function setText(root, selector, value) {
    var node = root.querySelector(selector);
    if (node) node.textContent = value;
  }

  function activate(root, key) {
    var data = catalog[key] || catalog.development;
    var workspace = root.querySelector("[data-service-workspace]");
    var icon = root.querySelector("[data-service-icon]");

    root.querySelectorAll("[data-service-category]").forEach(function (tab) {
      var active = tab.getAttribute("data-service-category") === key;
      tab.classList.toggle("active", active);
      if (active) tab.setAttribute("aria-current", "true");
      else tab.removeAttribute("aria-current");
    });

    if (workspace) {
      workspace.classList.add("is-switching");
      window.setTimeout(function () {
        workspace.classList.remove("is-switching");
      }, 160);
    }

    if (icon) icon.innerHTML = '<i class="' + data.icon + '"></i>';
    setText(root, "[data-service-label]", data.label);
    setText(root, "[data-service-title]", data.title);
    setText(root, "[data-service-desc]", data.desc);
    setText(root, "[data-service-stat-one]", data.stats[0]);
    setText(root, "[data-service-stat-two]", data.stats[1]);
    setText(root, "[data-service-stat-three]", data.stats[2]);
    setText(root, "[data-pillar-note-title]", data.noteTitle);
    setText(root, "[data-pillar-note-copy]", data.noteCopy);
    renderTags(root.querySelector("[data-service-tags]"), data.tags);
    renderCards(root.querySelector("[data-service-cards]"), data.services);
  }

  document.querySelectorAll(".brightloop-service-catalog").forEach(function (root) {
    root.addEventListener("click", function (event) {
      var tab = event.target.closest("[data-service-category]");
      if (!tab || !root.contains(tab)) return;
      event.preventDefault();
      activate(root, tab.getAttribute("data-service-category"));
    });
  });

  var servicePaths = {
    build: {
      title: "Start with product discovery",
      copy: "We clarify your users, features, screens, timeline, and launch scope before design or development starts.",
      checks: ["Define scope", "Plan screens & workflow", "Build launch roadmap"]
    },
    improve: {
      title: "Start with a system audit",
      copy: "We review performance, hosting, database structure, security, and code health before improving the current setup.",
      checks: ["Audit current system", "Prioritize fixes", "Plan stable upgrades"]
    },
    automate: {
      title: "Start with workflow mapping",
      copy: "We identify repeated manual tasks, data movement, approvals, and integration points before building automation.",
      checks: ["Map manual work", "Choose automation points", "Design integrations"]
    },
    grow: {
      title: "Start with growth diagnosis",
      copy: "We review your website, search visibility, lead sources, and reporting gaps before planning growth campaigns.",
      checks: ["Check visibility", "Find lead gaps", "Plan measurable campaigns"]
    }
  };

  document.querySelectorAll("[data-service-paths]").forEach(function (root) {
    var panel = root.querySelector("[data-path-panel]");
    var title = root.querySelector("[data-path-title]");
    var copy = root.querySelector("[data-path-copy]");
    var checks = root.querySelector("[data-path-checks]");

    root.addEventListener("click", function (event) {
      var card = event.target.closest("[data-path-key]");
      if (!card || !root.contains(card)) return;

      var data = servicePaths[card.getAttribute("data-path-key")] || servicePaths.build;
      root.querySelectorAll("[data-path-key]").forEach(function (item) {
        item.classList.toggle("is-active", item === card);
      });

      if (panel) {
        panel.classList.add("is-switching");
        window.setTimeout(function () {
          panel.classList.remove("is-switching");
        }, 160);
      }

      if (title) title.textContent = data.title;
      if (copy) copy.textContent = data.copy;
      if (checks) {
        checks.innerHTML = data.checks.map(function (item) {
          return '<span><i class="fa-solid fa-check"></i> ' + item + "</span>";
        }).join("");
      }
    });
  });
})();
