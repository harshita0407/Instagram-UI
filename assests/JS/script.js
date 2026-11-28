document.addEventListener('DOMContentLoaded', ()=>{
    //Theme Toggle handler
    const themeToggleBtn = document.getElementById('themeToggleBtn')
    const mobileThemeToggleBtn = document.getElementById('mobileThemeToggleBtn')
    const themeIcon = document.getElementById('themeIcon')
    const mobileThemeIcon = document.getElementById('mobileThemeIcon')
    const htmlElement = document.documentElement


    function ToggleTheme(){
        const currentTheme = htmlElement.getAttribute('data-theme')
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        htmlElement.setAttribute('data-theme', newTheme)
        if(themeIcon) themeIcon.className = newTheme === 'light'? 'ph ph-moon' : 'ph ph-sun'
        if(mobileThemeIcon) mobileThemeIcon.className = newTheme === 'light'? 'ph ph-moon' : 'ph ph-sun'
    }

    if(themeToggleBtn) themeToggleBtn.addEventListener('click', ToggleTheme)
          if(mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', ToggleTheme)

            // SIDEBAR ACTIVE STATE
            const  navItems =  document.querySelectorAll('.nav-menu .nav-item')
            navItems.forEach(item =>{
                item.addEventListener('click',(e)=>{
                    e.preventDefault()
                    navItems.forEach(nav =>{
                        nav.classList.remove('active')
                        item.classList.add('active')
                    })
                })
            })
             
            //MOBILE BOTTON NAV ACTIVE STATE
            const mobileNavBtns =  document.querySelectorAll('.mobile-bottom-nav .mobile-nav-button')
            mobileNavBtns.forEach(btn =>{
                btn.addEventListener('click', ()=>{
                      mobileNavBtns.forEach(b => b.classList.remove('active'))
                      btn.classList.add('active')
                      
                })
            })
})




const posts = [
    {
        username: "V",
        location: "Seoul, South Korea",
        profileImage: "assests/images/V.jpeg",
        postImage: "assests/images/tae-post.jpeg",
        likedBy: "jin",
        likes: "2M",
        caption: "Thank you for the beautiful memories. 💜"
    },
    {
        username: "rkive",
        location: "New York, USA",
        profileImage: "assests/images/Rm.jpg",
        postImage: "assests/images/RM INSTAGRAM POST.jpeg",
        likedBy: "uarmyhope",
        likes: "1.8M",
        caption: "Finding inspiration in every little thing."
    },
    {
        username: "agustd",
        location: "Tokyo, Japan",
        profileImage: "assests/images/670304983_18103857806679912_7480667757006178883_n.jpg",
        postImage: "assests/images/sugapost.jpeg",
        likedBy: "thv",
        likes: "1.5M",
        caption: "Music speaks when words cannot."
    },
    {
        username: "eunwo.o_c",
        location: "Paris, France",
        profileImage: "assests/images/eunwo.jpg",
        postImage: "assests/images/eunwopost.jpeg",
        likedBy: "rkive",
        likes: "980K",
        caption: "A little sunshine makes everything better."
    },
    {
        username: "roses_are_rosie",
        location: "London, UK",
        profileImage: "assests/images/rose.jpg",
        postImage: "assests/images/rosiepost.jpeg",
        likedBy: "lalalalisa_m",
        likes: "1.2M",
        caption: "Creating memories and chasing dreams. 🌸"
    },
    {
        username: "jin",
        location: "Busan, South Korea",
        profileImage: "assests/images/jin.jpg",
        postImage: "assests/images/jinpost.jpeg",
        likedBy: "agustd",
        likes: "2.1M",
        caption: "Eat well, smile often, and stay happy!"
    },
    {
        username: "uarmyhope",
        location: "Los Angeles, USA",
        profileImage: "assests/images/jhope.jpg",
        postImage: "assests/images/jhope (ig post) _ 260610.jpeg",
        likedBy: "jin",
        likes: "1.7M",
        caption: "Keep shining and spreading positive energy!"
    },
    {
        username: "lalalalisa_m",
        location: "Bangkok, Thailand",
        profileImage: "assests/images/lisa.jpg",
        postImage: "assests/images/Lisa Manoban Lalisa Manobal Lalisa.jpeg",
        likedBy: "roses_are_rosie",
        likes: "2.5M",
        caption: "Living my life, one beautiful moment at a time. ✨"
    }
];

const feedGrid = document.querySelector('.feed-grid')
function showFeed(){
    feedGrid.innerHTML = '';

    posts.forEach((post)=>{
   // Main Post Card
    const postCard = document.createElement("article");
    postCard.classList.add("post-card");

    // Post Header
    const postHeader = document.createElement("div");
    postHeader.classList.add("post-header");

    // Post Author
    const postAuthor = document.createElement("div");
    postAuthor.classList.add("post-author");

    // Profile Image
    const authorAvatar = document.createElement("img");
    authorAvatar.classList.add("author-avatar");
    authorAvatar.src = post.profileImage;
    authorAvatar.alt = "profile image";

    // Author Info
    const authorInfo = document.createElement("div");
    authorInfo.classList.add("author-info");

    const authorName = document.createElement("h4");
    authorName.classList.add("author-name");
    authorName.textContent = post.username;

    const postLocation = document.createElement("span");
    postLocation.classList.add("post-location");
    postLocation.textContent = post.location;

    // Follow and More Buttons
    const postHeaderActions = document.createElement("div");
    postHeaderActions.classList.add("post-header-actions");

    const followBtn = document.createElement("button");
    followBtn.classList.add("follow-btn");
    followBtn.textContent = "Follow";

    const moreBtn = document.createElement("button");
    moreBtn.classList.add("more-btn");

    const moreIcon = document.createElement("i");
    moreIcon.classList.add("ph", "ph-dots-three-horizontal");

    // Post Image
    const postImageContainer = document.createElement("div");
    postImageContainer.classList.add("post-image-container");

    const postImage = document.createElement("img");
    postImage.classList.add("post-image");
    postImage.src = post.postImage;
    postImage.alt = "post photo";

    // Post Content
    const postContent = document.createElement("div");
    postContent.classList.add("post-content");

    // Post Actions
    const postActions = document.createElement("div");
    postActions.classList.add("post-actions");

    const actionGroup = document.createElement("div");
    actionGroup.classList.add("action-group");

    // Action Icons
    const heartIcon = document.createElement("i");
    heartIcon.classList.add("ph", "ph-heart", "action-icon");

    const commentIcon = document.createElement("i");
    commentIcon.classList.add("ph", "ph-chat-circle", "action-icon");

    const shareIcon = document.createElement("i");
    shareIcon.classList.add("ph", "ph-paper-plane-tilt", "action-icon");

    // Bookmark
    const bookmarkIcon = document.createElement("i");
    bookmarkIcon.classList.add("ph", "ph-bookmark-simple", "action-icon", "bookmark");

    // Post Likes
    const postLike = document.createElement("div");
    postLike.classList.add("post-like");

    const likeIcon = document.createElement("i");
    likeIcon.classList.add("ph-fill", "ph-heart");

    likeIcon.style.color = "#e11d48";
    likeIcon.style.verticalAlign = "middle";

    postLike.append(likeIcon, ` Liked by ${post.likedBy} and ${post.likes} others`);

    // Caption
    const postCaption = document.createElement("p");
    postCaption.classList.add("post-caption");
    postCaption.textContent = post.caption;


    // APPENDING ELEMENTS

    authorInfo.append(authorName, postLocation);

    postAuthor.append(authorAvatar, authorInfo);

    moreBtn.append(moreIcon);

    postHeaderActions.append(followBtn, moreBtn);

    postHeader.append(postAuthor, postHeaderActions);

    postImageContainer.append(postImage);

    actionGroup.append(heartIcon, commentIcon, shareIcon);

    postActions.append(actionGroup, bookmarkIcon);

    postContent.append(postActions, postLike, postCaption);

    postCard.append(postHeader, postImageContainer, postContent);

    feedGrid.append(postCard);

   
})
}

showFeed()




const stories = [
    {
        username: "Your Story",
        profileImage: "assests/images/jminstadp.jpeg",
        status: "your-story"
    },
    {
        username: "V",
        profileImage: "assests/images/V.jpeg",
        status: "useen",
        live: true
    },
    {
        username: "agustd",
        profileImage: "assests/images/670304983_18103857806679912_7480667757006178883_n.jpg",
        status: "useen"
    },
    {
        username: "rkive",
        profileImage: "assests/images/Rm.jpg",
        status: "useen"
    },
    {
        username: "jin",
        profileImage: "assests/images/jin.jpg",
        status: "useen"
    },
    {
        username: "uarmyhope",
        profileImage: "assests/images/jhope.jpg",
        status: "useen"
    },
    {
        username: "mnijungkook",
        profileImage: "assests/images/JK.jpg",
        status: "useen"
    },
    {
        username: "eunwo.o_c",
        profileImage: "assests/images/eunwo.jpg",
        status: "useen"
    },
    {
        username: "page.soobin",
        profileImage: "assests/images/soobin.jpg",
        status: "useen"
    },
    {
        username: "taylorswift",
        profileImage: "assests/images/swift.jpg",
        status: "useen"
    },
    {
        username: "yawnzzn",
        profileImage: "assests/images/YEONBIN.jpg",
        status: "useen"
    },
    {
        username: "roses_are_rosie",
        profileImage: "assests/images/rose.jpg",
        status: "useen"
    },
    {
        username: "jennierubyjane",
        profileImage: "assests/images/jennie.jpg",
        status: "useen"
    },
    {
        username: "sooyaaa__",
        profileImage: "assests/images/jisoo.jpg",
        status: "seen"
    },
    {
        username: "lalalalisa_m",
        profileImage: "assests/images/lisa.jpg",
        status: "seen"
    }
];

const storiesFlex = document.querySelector('.stories-flex');

function showStories() {

    storiesFlex.innerHTML = '';

    stories.forEach(function(story) {

        // Main story card
        const storyCard = document.createElement('div');
        storyCard.classList.add('story-card');

        // Ring container
        const ringContainer = document.createElement('div');
        ringContainer.classList.add('story-ring-container');

        // Add status class dynamically
        ringContainer.classList.add(story.status);

        // Profile image
        const storyAvatar = document.createElement('img');
        storyAvatar.src = story.profileImage;
        storyAvatar.classList.add('story-avatar');
        storyAvatar.alt = story.username;

        ringContainer.append(storyAvatar);

        // Add plus badge for Your Story
        if (story.status === 'your-story') {

            const addBadge = document.createElement('div');
            addBadge.classList.add('story-add-badge');

            const plusIcon = document.createElement('i');
            plusIcon.classList.add('ph-bold', 'ph-plus');

            addBadge.append(plusIcon);
            ringContainer.append(addBadge);
        }

        // Live badge
        if (story.live) {

            const liveBadge = document.createElement('span');
            liveBadge.classList.add('story-live-badge');
            liveBadge.textContent = 'LIVE';

            ringContainer.append(liveBadge);
        }

        // Username
        const storyUsername = document.createElement('span');
        storyUsername.classList.add('story-username');
        storyUsername.textContent = story.username;

        // Append everything
        storyCard.append(ringContainer);
        storyCard.append(storyUsername);

        storiesFlex.append(storyCard);

    });

}

showStories();