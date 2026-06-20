// Phase-1 primitive type vs type inference
let employeeEmail: string = "shorifulislam433@gmail.com";
let totalYearsExperience: number = 5;
let isTeamLead: boolean = true;

let currentCity = "Dhaka"; // TypeScript infers the type as string

// interface vs type alias
interface UserProfile {
    id: number;
    name: string;
    email: string;
    phoneNumber?: string; // Optional property
}

type UserProfileType = {x: number; y: number}; // Type alias for a point in 2D space
type ID = number | string; // Type alias for a union type

// enum vs union types
enum ProjectStatus {
    PENDING = "Pending",
    IN_PROGRESS = "In Progress",
    COMPLETED = "Completed"
}

let currentProjectStatus: ProjectStatus = ProjectStatus.IN_PROGRESS;

type UserRole = "Admin" | "Developer" | "Manager"; // Union type for user roles
let systemRole: UserRole = "Developer"; // Valid assignment
// let systemRole: UserRole = "Tester"; // Invalid assignment

// generic types
interface ApiResponse<T> {
    success: boolean;
    data: T;
    message: string;
}

// reusing it for a user profile response
const userResponse: ApiResponse<UserProfile> = {
    success: true,
    data: {id: 1, name: "Shoriful Islam", email: "shorifulislam433@gmail.com"},
    message: "User profile retrieved successfully"
}


// typescript code block defining a type or interface for a hotel booking application
interface Booking {
    id: number;
    guestName: string;
    roomType: "Single" | "Double" | "Suite"; // Union type for room types
    checkInDate: Date;
    checkOutDate: Date;
}


function processBooking(booking: Booking) {
    console.log(`Processing booking for ${booking.guestName}`);
    console.log(`Room Type: ${booking.roomType}`);
    console.log(`Check-in Date: ${booking.checkInDate.toDateString()}`);
    console.log(`Check-out Date: ${booking.checkOutDate.toDateString()}`);
}

const newBooking: Booking = {
    id: 101,
    guestName: "John Doe",
    roomType: "Double",
    checkInDate: new Date("2023-10-01"),
    checkOutDate: new Date("2023-10-05")
};

processBooking(newBooking);