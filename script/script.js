function categoryContainer(params) {
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res) => res.json())
    .then((data) => displayCategory(data.categories));
}

function displayCategory(category) {
  const categoryContainer = document.getElementById("category_container");
  for (const cat of category) {
    const categoryDiv = document.createElement("div");
    categoryDiv.innerHTML = `
        <button onclick ="loadCategoryVideos(${cat.category_id})" class="btn btn-sm text-black hover:bg-[#FF1F3D] hover:text-white">${cat.category}</button>
        `;
    categoryContainer.appendChild(categoryDiv);
  }
}
const loadCategoryVideos = (id) => {
  console.log(id);
  const url = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
  console.log(url);

  fetch(url)
    .then((res) => res.json())
    .then((data) => displayVideo(data.category));
};
const videoCategori = () => {
  fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
    .then((res) => res.json())
    .then((data) => displayVideo(data.videos));
};

const displayVideo = (videos) => {
  const videoElement = document.getElementById("video_container");
  videoElement.innerHTML = "";
  if (videos.length == 0) {
    videoElement.innerHTML = `
    <div class="col-span-full text-center flex flex-col justify-center items-center py-20">
      <img src="./assets/Icon.png" alt="">
      <h2 class="text-2xl font-bold">Oops!! Sorry, There is no content here</h2>
    </div>
    `;
    return;
  }
  videos.forEach((video) => {
    console.log(video);
    const createCart = document.createElement("div");
    createCart.innerHTML = `
    <div class="card bg-base-100">
        <figure class="relative">
          <img
            class="h-48 w-96"
            src="${video.thumbnail}"
          />
          <span
            class="absolute bottom-2 text-white right-2 bg-[#171717] p-1 rounded-md px-2"
            >3hrs 56 min ago</span
          >
        </figure>
        <div class="flex px-0 py-5 gap-3">
          <div class="profile">
            <div class="avatar">
              <div class="ring-primary w-10 rounded-full">    
                <img
                  src="${video.authors[0].profile_picture}"
                />
              </div>
            </div>
          </div>
          <div class="intro">
            <h2 class="text-xl font-bold">
            ${video.title}
            </h2>
            <p class="text-sm text-gray-400 flex gap-2 py-3">
              ${video.authors[0].profile_name}
              <img
                class="w-5 h-5"
                src="https://img.icons8.com/?size=96&id=98A4yZTt9abw&format=png 
                "
                alt=""
              />
            </p>
            <p class="text-sm text-gray-400">${video.others.views}</p>
          </div>
        </div>
      </div>
    `;
    videoElement.appendChild(createCart);
  });
};

categoryContainer();
