// Books Database - WITH LOCAL IMAGE PATHS


const booksData = [
    {
        id: 1,
        title: "The Night Circus",
        author: "Erin Morgenstern",
        genre: "fantasy",
        pages: 387,
        length: "medium",
        image: "images/books/book1.jpg",  
        synopsis: "The circus arrives without warning. No announcements precede it. It is simply there, when yesterday it was not. Within the black-and-white striped canvas tents is an utterly unique experience full of breathtaking amazements. It is called Le Cirque des Rêves, and it is only open at night.",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "4.03/5", reviews: "500K+" },
            { source: "Amazon", rating: "4.1/5", reviews: "15K+" },
            { source: "LibraryThing", rating: "4.2/5", reviews: "8K+" }
        ]
    },
    {
        id: 2,
        title: "Project Hail Mary",
        author: "Andy Weir",
        genre: "sci-fi",
        pages: 496,
        length: "long",
        image: "images/books/book2.jpg",
        synopsis: "Ryland Grace is the sole survivor on a desperate, last-chance mission to save humanity and Earth itself. Except that right now, he doesn't know that. He can't even remember his own name, let alone the nature of his assignment or how to complete it.",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "4.52/5", reviews: "400K+" },
            { source: "Amazon", rating: "4.7/5", reviews: "50K+" },
            { source: "Publishers Weekly", rating: "★★★★★", reviews: "Starred Review" }
        ]
    },
    {
        id: 3,
        title: "The Seven Husbands of Evelyn Hugo",
        author: "Taylor Jenkins Reid",
        genre: "fiction",
        pages: 388,
        length: "medium",
        image: "images/books/book3.jpg",
        synopsis: "Aging and reclusive Hollywood movie icon Evelyn Hugo is finally ready to tell the truth about her glamorous and scandalous life. But when she chooses unknown magazine reporter Monique Grant for the job, no one is more astounded than Monique herself.",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "4.45/5", reviews: "800K+" },
            { source: "Amazon", rating: "4.6/5", reviews: "70K+" },
            { source: "New York Times", rating: "Bestseller", reviews: "Critics' Pick" }
        ]
    },
    {
        id: 4,
        title: "The Thursday Murder Club",
        author: "Richard Osman",
        genre: "mystery",
        pages: 368,
        length: "medium",
        image: "images/books/book4.jpg",
        synopsis: "In a peaceful retirement village, four unlikely friends meet weekly in the Jigsaw Room to discuss unsolved crimes; together they call themselves The Thursday Murder Club. When a local developer is found dead, these amateur detectives find themselves in the middle of their first live case.",
        series: [
            "Book 1 of 4 in the Thursday Murder Club series",
            "Followed by: The Man Who Died Twice",
            "Followed by: The Bullet That Missed",
            "Followed by: The Last Devil to Die"
        ],
        ratings: [
            { source: "Goodreads", rating: "4.22/5", reviews: "300K+" },
            { source: "Amazon", rating: "4.5/5", reviews: "40K+" },
            { source: "Sunday Times", rating: "Bestseller", reviews: "#1" }
        ]
    },
    {
        id: 5,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        genre: "thriller",
        pages: 336,
        length: "medium",
        image: "images/books/book5.jpg",
        synopsis: "Alicia Berenson's life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house overlooking a park in one of London's most desirable areas. One evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face. She then never speaks another word.",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "4.08/5", reviews: "600K+" },
            { source: "Amazon", rating: "4.4/5", reviews: "80K+" },
            { source: "New York Times", rating: "Bestseller", reviews: "#1" }
        ]
    },
    {
        id: 6,
        title: "Beach Read",
        author: "Emily Henry",
        genre: "romance",
        pages: 368,
        length: "medium",
        image: "images/books/book6.jpg",
        synopsis: "Augustus Everett is an acclaimed author of literary fiction. January Andrews writes bestselling romance. When she pens a happily ever after, he kills off his entire cast. They're polar opposites. In fact, the only thing they have in common is that for the next three months, they're living in neighboring beach houses.",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "4.05/5", reviews: "400K+" },
            { source: "Amazon", rating: "4.3/5", reviews: "30K+" },
            { source: "Bookpage", rating: "★★★★", reviews: "Must Read" }
        ]
    },
    {
        id: 7,
        title: "The House in the Cerulean Sea",
        author: "TJ Klune",
        genre: "fantasy",
        pages: 398,
        length: "medium",
        image: "images/books/book7.jpg",
        synopsis: "Linus Baker is a caseworker for magical youth. He's given a curious and highly classified assignment: travel to Marsyas Island Orphanage, where six dangerous children reside: a gnome, a sprite, a wyvern, an unidentifiable green blob, a were-Pomeranian, and the Antichrist.",
        series: [
            "Book 1 of 2 in the Cerulean Chronicles",
            "Followed by: Somewhere Beyond the Sea"
        ],
        ratings: [
            { source: "Goodreads", rating: "4.39/5", reviews: "500K+" },
            { source: "Amazon", rating: "4.6/5", reviews: "40K+" },
            { source: "Publishers Weekly", rating: "★★★★★", reviews: "Starred" }
        ]
    },
    {
        id: 8,
        title: "Piranesi",
        author: "Susanna Clarke",
        genre: "fantasy",
        pages: 245,
        length: "short",
        image: "images/books/book8.jpg",
        synopsis: "Piranesi's house is no ordinary building: its rooms are infinite, its corridors endless, its walls are lined with thousands upon thousands of statues, each one different from all the others. Within the labyrinth of halls an ocean is imprisoned; waves thunder up staircases, rooms are flooded in an instant.",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "4.11/5", reviews: "200K+" },
            { source: "Amazon", rating: "4.3/5", reviews: "15K+" },
            { source: "Guardian", rating: "★★★★★", reviews: "Masterpiece" }
        ]
    },
    {
        id: 9,
        title: "Mexican Gothic",
        author: "Silvia Moreno-Garcia",
        genre: "thriller",
        pages: 301,
        length: "medium",
        image: "images/books/book9.jpg",
        synopsis: "After receiving a frantic letter from her newly-wed cousin begging for someone to save her from a mysterious doom, Noemí Taboada heads to High Place, a distant house in the Mexican countryside. The mansion sits on a hill, and the land around it is haunted by an ancient curse.",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "3.88/5", reviews: "250K+" },
            { source: "Amazon", rating: "4.1/5", reviews: "25K+" },
            { source: "NPR", rating: "Best Book", reviews: "2020" }
        ]
    },
    {
        id: 10,
        title: "Klara and the Sun",
        author: "Kazuo Ishiguro",
        genre: "sci-fi",
        pages: 307,
        length: "medium",
        image: "images/books/book10.jpg",
        synopsis: "Klara and the Sun is a magnificent novel from the Nobel laureate Kazuo Ishiguro about our rapidly changing modern world. It tells the story of Klara, an Artificial Friend with outstanding observational qualities, who, from her place in the store, watches carefully the behavior of those who come in to browse.",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "3.85/5", reviews: "200K+" },
            { source: "Amazon", rating: "4.0/5", reviews: "20K+" },
            { source: "New York Times", rating: "Notable Book", reviews: "2021" }
        ]
    },
    {
        id: 11,
        title: "The Midnight Library",
        author: "Matt Haig",
        genre: "fiction",
        pages: 288,
        length: "medium",
        image: "images/books/book11.jpg",
        synopsis: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices. Would you have done anything different, if you had the chance to undo your regrets?",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "4.26/5", reviews: "700K+" },
            { source: "Amazon", rating: "4.5/5", reviews: "60K+" },
            { source: "GMA Book Club", rating: "Selection", reviews: "2021" }
        ]
    },
    {
        id: 12,
        title: "The Guest List",
        author: "Lucy Foley",
        genre: "mystery",
        pages: 322,
        length: "medium",
        image: "images/books/book12.jpg",
        synopsis: "On an island off the coast of Ireland, guests gather to celebrate two people joining their lives together as one. The groom: handsome and charming, a rising television star. The bride: smart and ambitious, a magazine publisher. It's a wedding for a magazine, or for a celebrity: the designer dress, the remote location, the luxe party favors, the boutique whiskey.",
        series: [],
        ratings: [
            { source: "Goodreads", rating: "3.92/5", reviews: "400K+" },
            { source: "Amazon", rating: "4.2/5", reviews: "50K+" },
            { source: "Reese's Book Club", rating: "Pick", reviews: "2020" }
        ]
    }
];