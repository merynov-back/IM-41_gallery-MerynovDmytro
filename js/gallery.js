const images = [
  {
    preview: "https://picsum.photos/id/1015/360/200",
    original: "https://picsum.photos/id/1015/1280/720",
    description: "Фіорд серед скель",
  },
  {
    preview: "https://picsum.photos/id/1016/360/200",
    original: "https://picsum.photos/id/1016/1280/720",
    description: "Червоні скелі на заході сонця",
  },
  {
    preview: "https://picsum.photos/id/1018/360/200",
    original: "https://picsum.photos/id/1018/1280/720",
    description: "Зелені пагорби і дорога в горах",
  },
  {
    preview: "https://picsum.photos/id/1036/360/200",
    original: "https://picsum.photos/id/1036/1280/720",
    description: "Засніжені гори",
  },
  {
    preview: "https://picsum.photos/id/1039/360/200",
    original: "https://picsum.photos/id/1039/1280/720",
    description: "Водоспад у лісі",
  },
  {
    preview: "https://picsum.photos/id/1043/360/200",
    original: "https://picsum.photos/id/1043/1280/720",
    description: "Сосновий ліс біля скелі",
  },
  {
    preview: "https://picsum.photos/id/1044/360/200",
    original: "https://picsum.photos/id/1044/1280/720",
    description: "Гірська річка в тумані",
  },
  {
    preview: "https://picsum.photos/id/1050/360/200",
    original: "https://picsum.photos/id/1050/1280/720",
    description: "Скелястий берег моря",
  },
  {
    preview: "https://picsum.photos/id/1069/360/200",
    original: "https://picsum.photos/id/1069/1280/720",
    description: "Медуза в синій воді",
  },
];

const gallery = document.querySelector(".gallery");

const markup = images
  .map(
    ({ preview, original, description }) => `
  <li class="gallery-item">
    <a class="gallery-link" href="${original}">
      <img
        class="gallery-image"
        src="${preview}"
        data-source="${original}"
        alt="${description}"
      />
    </a>
  </li>`
  )
  .join("");

gallery.insertAdjacentHTML("beforeend", markup);

gallery.addEventListener("click", (e) => {
  e.preventDefault();

  // click between the cards hits the ul itself, not an image
  if (e.target.nodeName !== "IMG") return;

  const url = e.target.dataset.source;
  console.log(url);

  const instance = basicLightbox.create(`
    <div class="modal">
      <img src="${url}" alt="${e.target.alt}" width="1112" height="640">
      <p class="modal__text">${e.target.alt}</p>
    </div>
  `, {
    onShow: () => document.addEventListener("keydown", onEscape),
    onClose: () => document.removeEventListener("keydown", onEscape),
  });

  function onEscape(event) {
    if (event.code === "Escape") instance.close();
  }

  instance.show();
});
