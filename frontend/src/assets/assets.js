import video_banner from "./home-page-banner.mp4";
import people_org from "./people-org.png";
import people from "./people.png";

export const assets = {
    video_banner: video_banner,
    people: people,
    people_org: people_org
};

export const steps = [
    {
        step: "Step 1",
        title: "Upload your image",
        description: "First, select the image you want to remove background from. We only support JPG and PNG format.",
    },
    {
        step: "Step 2",
        title: "Let magic remove the background",
        description: "Click the 'Remove Background' button and let our AI do the magic. It will automatically detect and remove the background. You can also choose different background colors apart from white.",
    },
    {
        step: "Step 3",
        title: "Download your image",
        description: "Once the background is removed, you can download your image in high resolution. You can also select different background color.",
    }
];

export const categories = ["People", "Product", "Animals", "Cars", "Graphics"];

export const plans = [
    {
        id: "1",
        name: "Basic",
        price: "199",
        credits: "100 credits",
        description: "Ideal for personal use or small projects.",
        popular: false,
    },
    {
        id: "2",
        name: "Premium",
        price: "499",
        credits: "300 credits",
        description: "Best for frequent users and small businesses.",
        popular: true,
    },
    {
        id: "3",
        name: "Ultimate",
        price: "1499",
        credits: "1000 credits",    
        description: "Perfect for professionals and large projects.",
        popular: true,
    }
];

export const testimonialsData = [
    {
        name: "Amit Sharma",
        title: "Freelance Designer",
        message: "Snaperase made background removal effortless! The results are crisp and professional. Highly recommended for anyone working with images.",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        name: "Priya Verma",
        title: "E-commerce Seller",
        message: "I save hours every week using this tool for my product photos. The interface is simple and the output quality is amazing.",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        name: "Rahul Mehta",
        title: "Marketing Manager",
        message: "The is a game changer for our product campaigns. Fast, reliable, and super easy to use!",
        avatar: "https://randomuser.me/api/portraits/men/65.jpg"
    },
    {
        name: "Sneha Kapoor",
        title: "Content Creator",
        message: "I love how quickly I can get transparent backgrounds for my thumbnails. Snaperase is now part of my daily workflow.",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    }
];
