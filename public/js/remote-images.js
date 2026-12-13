(function () {
  "use strict";

  var remoteImages = {
    about: [
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80"
    ],
    blog: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80"
    ],
    instagram: [
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=500&q=80"
    ],
    latest: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=80"
    ],
    project: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=80"
    ],
    section: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80"
    ],
    service: [
      "https://images.unsplash.com/photo-1483058712412-4245e9b90334?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80"
    ],
    people: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    ]
  };

  var skipPattern = /images\/(logo|icon|shape)\//i;
  var localOnlyPattern = /images\/service\/service-hero-system\.png/i;
  var heroPattern = /images\/slider\//i;

  function normalizePath(value) {
    return (value || "").replace(/\\/g, "/").replace(/images\/\//i, "images/");
  }

  function hash(value) {
    var total = 0;
    for (var i = 0; i < value.length; i += 1) {
      total = (total + value.charCodeAt(i) * (i + 1)) % 9973;
    }
    return total;
  }

  function pick(list, key) {
    return list[hash(key) % list.length];
  }

  function categoryFor(path) {
    if (/\/(team-member|testimonial|commenter)\//i.test(path) || /\/(avatar|user)\./i.test(path)) {
      return "people";
    }
    if (/\/instagram\//i.test(path)) return "instagram";
    if (/\/latest-post\//i.test(path)) return "latest";
    if (/\/blog|\/blog-detail\//i.test(path)) return "blog";
    if (/\/project\//i.test(path)) return "project";
    if (/\/service\//i.test(path)) return "service";
    if (/\/section-bg\//i.test(path)) return "section";
    if (/\/about\//i.test(path)) return "about";
    return "";
  }

  function remoteFor(path) {
    var normalized = normalizePath(path);
    var category = categoryFor(normalized);

    if (!category || skipPattern.test(normalized) || heroPattern.test(normalized) || localOnlyPattern.test(normalized)) {
      return "";
    }

    return pick(remoteImages[category], normalized);
  }

  function swapImages() {
    Array.prototype.forEach.call(document.querySelectorAll("img[src*='images/']"), function (image) {
      var source = image.getAttribute("src");
      var remote = remoteFor(source);
      if (remote) {
        image.classList.add("remote-content-image");
        image.setAttribute("src", remote);
        if (!image.getAttribute("alt")) {
          var category = categoryFor(normalizePath(source));
          image.setAttribute("alt", category ? "BrightLoop " + category + " image" : "BrightLoop website image");
        }
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll("[style*='images/']"), function (element) {
      var style = element.getAttribute("style");
      var updated = style.replace(/url\((['"]?)([^'")]*images\/[^'")]+)\1\)/gi, function (match, quote, path) {
        var remote = remoteFor(path);
        return remote ? "url(\"" + remote + "\")" : match;
      });

      if (updated !== style) {
        element.setAttribute("style", updated);
      }
    });
  }

  swapImages();
})();
