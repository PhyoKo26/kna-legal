export interface Attorney {
    id: string;
    name: string;
    photoUrl: string;
    title: string;
    education: string[];
    barAdmissions: string[];
    notableCases: string[];
    bio: string;
    slug: string;
    contactEmail?: string;
    linkedInUrl?: string;
}

export const attorneys: Attorney[] = [
    {
        id: "jane-doe",
        name: "Jane Doe",
        photoUrl: "https://randomuser.me/api/portraits/women/44.jpg",
        title: "Senior Partner",
        education: [
            "J.D., Harvard Law School",
            "B.A., Political Science, Yale University",
        ],
        barAdmissions: ["New York", "California"],
        notableCases: [
            "Won landmark corporate fraud case in 2020",
            "Defended high-profile criminal case in 2018",
        ],
        bio: "Jane Doe has over 20 years of experience representing clients in complex corporate and criminal law matters.",
        slug: "jane-doe",
        contactEmail: "jane.doe@lawfirm.com",
        linkedInUrl: "https://linkedin.com/in/janedoe",
    },
    {
        id: "john-smith",
        name: "John Smith",
        photoUrl: "https://randomuser.me/api/portraits/men/46.jpg",
        title: "Associate Attorney",
        education: [
            "J.D., Stanford Law School",
            "B.A., Economics, UCLA"
        ],
        barAdmissions: ["California"],
        notableCases: [
            "Successfully negotiated multi-million dollar settlements"
        ],
        bio: "John Smith focuses on family law and mediation with a client-first approach.",
        slug: "john-smith",
        contactEmail: "john.smith@lawfirm.com",
        linkedInUrl: "https://linkedin.com/in/johnsmith",
    },
    {
        id: "emily-chen",
        name: "Emily Chen",
        photoUrl: "https://randomuser.me/api/portraits/women/65.jpg",
        title: "Litigation Partner",
        education: [
            "J.D., Columbia Law School",
            "B.A., English, University of Michigan"
        ],
        barAdmissions: ["New York", "New Jersey"],
        notableCases: [
            "Lead counsel in class action suit against major insurer",
            "Secured acquittal in high-profile white-collar case"
        ],
        bio: "Emily Chen is recognized for her strategic litigation skills and commitment to client advocacy in both state and federal courts.",
        slug: "emily-chen",
        contactEmail: "emily.chen@lawfirm.com",
        linkedInUrl: "https://linkedin.com/in/emilychen",
    },
    {
        id: "michael-brown",
        name: "Michael Brown",
        photoUrl: "https://randomuser.me/api/portraits/men/52.jpg",
        title: "Corporate Counsel",
        education: [
            "J.D., University of Chicago",
            "B.S., Finance, Boston College"
        ],
        barAdmissions: ["Illinois", "Texas"],
        notableCases: [
            "Advised on $500M tech merger",
            "Negotiated international licensing agreements"
        ],
        bio: "Michael Brown specializes in corporate transactions, mergers and acquisitions, and international business law.",
        slug: "michael-brown",
        contactEmail: "michael.brown@lawfirm.com",
        linkedInUrl: "https://linkedin.com/in/michaelbrown",
    },
    {
        id: "sophia-lee",
        name: "Sophia Lee",
        photoUrl: "https://randomuser.me/api/portraits/women/68.jpg",
        title: "Criminal Defense Attorney",
        education: [
            "J.D., Georgetown University Law Center",
            "B.A., Sociology, University of Pennsylvania"
        ],
        barAdmissions: ["District of Columbia", "Maryland"],
        notableCases: [
            "Defended client in federal cybercrime case",
            "Won dismissal in major narcotics prosecution"
        ],
        bio: "Sophia Lee is known for her vigorous defense strategies and dedication to protecting clients' rights in complex criminal cases.",
        slug: "sophia-lee",
        contactEmail: "sophia.lee@lawfirm.com",
        linkedInUrl: "https://linkedin.com/in/sophialee",
    }
];
