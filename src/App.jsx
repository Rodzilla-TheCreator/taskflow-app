import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Star,
  MapPin,
  Clock3,
  ShieldCheck,
  ChevronRight,
  Calendar,
  Briefcase,
  Wrench,
  Sparkles,
  Truck,
  Hammer,
  Filter,
  CheckCircle2,
  User,
  MessageSquare,
  BadgeCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const categories = [
  {
    id: "cleaning",
    name: "Cleaning",
    icon: Sparkles,
    description: "Home, apartment, and deep cleaning services.",
  },
  {
    id: "moving",
    name: "Moving",
    icon: Truck,
    description: "Help with lifting, packing, and local moving.",
  },
  {
    id: "mounting",
    name: "Mounting",
    icon: Hammer,
    description: "TVs, shelves, frames, and wall installations.",
  },
  {
    id: "handyman",
    name: "Handyman",
    icon: Wrench,
    description: "Repairs, assembly, and general home help.",
  },
];

const workers = [
  {
    id: 1,
    name: "Daniel Foster",
    category: "mounting",
    title: "Furniture Assembly and Mounting Specialist",
    rate: 28,
    rating: 4.9,
    reviews: 214,
    city: "Monterrey",
    jobs: 430,
    bio: "Fast, detail-oriented professional focused on clean installations and excellent customer service.",
    skills: ["TV Mounting", "Shelves", "Furniture Assembly", "Drilling"],
    about: "I help clients complete mounting and assembly tasks safely and efficiently. I bring a professional attitude, the right tools, and strong attention to detail to every booking.",
    avatar: "DF",
  },
  {
    id: 2,
    name: "Sophia Reed",
    category: "cleaning",
    title: "Premium Home Cleaning Professional",
    rate: 24,
    rating: 4.8,
    reviews: 189,
    city: "Monterrey",
    jobs: 360,
    bio: "Reliable cleaning professional for routine and deep-clean appointments.",
    skills: ["Deep Cleaning", "Kitchen", "Bathrooms", "Apartment Reset"],
    about: "I specialize in transforming busy homes into clean, organized spaces. Clients value my consistency, communication, and quality standards.",
    avatar: "SR",
  },
  {
    id: 3,
    name: "Marcus Hill",
    category: "moving",
    title: "Moving Help and Heavy Lifting",
    rate: 31,
    rating: 4.9,
    reviews: 301,
    city: "San Pedro Garza Garcia",
    jobs: 520,
    bio: "Careful and efficient mover with strong experience in apartments and offices.",
    skills: ["Packing", "Unloading", "Heavy Lifting", "Organization"],
    about: "I support moving days with speed, care, and good communication. I work efficiently and treat every item with respect.",
    avatar: "MH",
  },
  {
    id: 4,
    name: "Olivia Carter",
    category: "handyman",
    title: "General Repairs and Home Support",
    rate: 27,
    rating: 4.7,
    reviews: 143,
    city: "Monterrey",
    jobs: 290,
    bio: "Dependable handyman for small home fixes and assembly work.",
    skills: ["Minor Repairs", "Installations", "Assembly", "Maintenance"],
    about: "I enjoy solving practical problems at home and helping clients get tasks done without stress. My focus is on reliability and a polished result.",
    avatar: "OC",
  },
  {
    id: 5,
    name: "Ethan Brooks",
    category: "mounting",
    title: "Wall Installations and Home Setup",
    rate: 26,
    rating: 4.8,
    reviews: 167,
    city: "Guadalupe",
    jobs: 318,
    bio: "Precise installer for home decor, office setups, and wall fixtures.",
    skills: ["Curtains", "Frames", "Mirrors", "Office Setup"],
    about: "I help create neat and secure wall installations. My clients appreciate fast turnaround and clean finishing.",
    avatar: "EB",
  },
  {
    id: 6,
    name: "Camila Torres",
    category: "cleaning",
    title: "Apartment and Office Cleaning",
    rate: 22,
    rating: 4.9,
    reviews: 256,
    city: "Monterrey",
    jobs: 401,
    bio: "Trusted cleaner with strong reviews and high repeat bookings.",
    skills: ["Office Cleaning", "Bedrooms", "Laundry Area", "Detailing"],
    about: "I provide organized, high-quality cleaning with a focus on professionalism and consistency.",
    avatar: "CT",
  },
];

const initialBookings = [
  {
    id: 101,
    workerName: "Daniel Foster",
    category: "Mounting",
    date: "2026-03-22",
    time: "15:00",
    status: "Upcoming",
    address: "Tec District, Monterrey",
  },
  {
    id: 102,
    workerName: "Sophia Reed",
    category: "Cleaning",
    date: "2026-03-10",
    time: "10:30",
    status: "Completed",
    address: "San Pedro, Monterrey",
  },
];

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

function App() {
  const [screen, setScreen] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [bookings, setBookings] = useState(initialBookings);
  const [bookingForm, setBookingForm] = useState({
    date: "",
    time: "",
    address: "",
    details: "",
  });

  const filteredWorkers = useMemo(() => {
    let list = workers.filter((worker) => {
      const matchesCategory = selectedCategory ? worker.category === selectedCategory.id : true;
      const term = search.trim().toLowerCase();
      const matchesSearch =
        worker.name.toLowerCase().includes(term) ||
        worker.title.toLowerCase().includes(term) ||
        worker.skills.join(" ").toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === "price") {
      list = [...list].sort((a, b) => a.rate - b.rate);
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else {
      list = [...list].sort((a, b) => b.jobs - a.jobs);
    }

    return list;
  }, [selectedCategory, search, sortBy]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSearch("");
    setScreen("workers");
  };

  const handleWorkerSelect = (worker) => {
    setSelectedWorker(worker);
    setScreen("profile");
  };

  const handleConfirmBooking = () => {
    if (!selectedWorker || !bookingForm.date || !bookingForm.time || !bookingForm.address) return;

    const newBooking = {
      id: Date.now(),
      workerName: selectedWorker.name,
      category: categories.find((c) => c.id === selectedWorker.category)?.name || "Service",
      date: bookingForm.date,
      time: bookingForm.time,
      status: "Upcoming",
      address: bookingForm.address,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setBookingForm({ date: "", time: "", address: "", details: "" });
    setScreen("tasks");
  };

  const NavBar = () => (
    <div className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-white shadow-sm">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500">Service Marketplace</p>
            <h1 className="text-xl font-semibold tracking-tight text-zinc-900">TaskFlow</h1>
          </div>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant={screen === "home" ? "default" : "outline"} onClick={() => setScreen("home")}>
            Home
          </Button>
          <Button variant={screen === "tasks" ? "default" : "outline"} onClick={() => setScreen("tasks")}>
            My Tasks
          </Button>
          <Button variant="outline">
            <User className="mr-2 h-4 w-4" /> Account
          </Button>
        </div>
      </div>
    </div>
  );

  const ScreenWrapper = ({ children }) => (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="mx-auto max-w-7xl px-6 py-8"
    >
      {children}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <NavBar />

      {screen === "home" && (
        <ScreenWrapper>
          <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <Card className="overflow-hidden rounded-3xl border-0 shadow-sm">
              <CardContent className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-8 text-white md:p-10">
                <Badge className="mb-4 bg-white/10 text-white hover:bg-white/10">Professional Marketplace Demo</Badge>
                <h2 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
                  Book trusted help for everyday tasks.
                </h2>
                <p className="mt-4 max-w-xl text-base text-zinc-300 md:text-lg">
                  A polished mobile-inspired marketplace skeleton modeled after the structure of TaskRabbit, with service discovery, worker profiles, booking, and task management.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button size="lg" className="rounded-2xl" onClick={() => setScreen("home")}>
                    Explore Services
                  </Button>
                  <Button size="lg" variant="secondary" className="rounded-2xl" onClick={() => setScreen("tasks")}>
                    View My Tasks
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Why this looks professional</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-zinc-600">
                <div className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900" />
                  <p>Clean marketplace architecture with realistic service flows.</p>
                </div>
                <div className="flex gap-3">
                  <Star className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900" />
                  <p>Trust signals like ratings, reviews, completed jobs, and badges.</p>
                </div>
                <div className="flex gap-3">
                  <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900" />
                  <p>End-to-end journey from browsing to booking and order tracking.</p>
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="mt-10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">Popular categories</h3>
                <p className="mt-1 text-zinc-600">Choose a service and continue to the marketplace.</p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <motion.div key={category.id} whileHover={{ y: -4 }} whileTap={{ scale: 0.99 }}>
                    <Card
                      className="cursor-pointer rounded-3xl border-zinc-200 shadow-sm transition-all hover:shadow-md"
                      onClick={() => handleCategorySelect(category)}
                    >
                      <CardContent className="p-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100">
                          <Icon className="h-6 w-6 text-zinc-900" />
                        </div>
                        <h4 className="mt-5 text-lg font-semibold">{category.name}</h4>
                        <p className="mt-2 text-sm leading-6 text-zinc-600">{category.description}</p>
                        <div className="mt-5 flex items-center text-sm font-medium text-zinc-900">
                          Browse professionals <ChevronRight className="ml-1 h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </section>
        </ScreenWrapper>
      )}

      {screen === "workers" && (
        <ScreenWrapper>
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Button variant="ghost" className="mb-2 px-0 text-zinc-600" onClick={() => setScreen("home")}>
                ← Back to categories
              </Button>
              <h2 className="text-3xl font-semibold tracking-tight">
                {selectedCategory?.name || "Services"} professionals
              </h2>
              <p className="mt-1 text-zinc-600">Browse available taskers, compare ratings, and choose the best fit.</p>
            </div>

            <div className="grid gap-3 md:grid-cols-[1fr_auto]">
              <div className="relative min-w-[280px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="rounded-2xl pl-9"
                  placeholder="Search by name, title, or skill"
                />
              </div>
              <div className="flex items-center gap-2 rounded-2xl border bg-white px-3">
                <Filter className="h-4 w-4 text-zinc-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-10 rounded-2xl bg-transparent text-sm outline-none"
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest rated</option>
                  <option value="price">Lowest price</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            {filteredWorkers.map((worker) => (
              <motion.div key={worker.id} whileHover={{ y: -3 }}>
                <Card className="rounded-3xl shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                      <div className="flex gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-900 text-lg font-semibold text-white">
                          {worker.avatar}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-xl font-semibold">{worker.name}</h3>
                            <Badge variant="secondary" className="rounded-xl">
                              <BadgeCheck className="mr-1 h-3.5 w-3.5" /> Verified
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm text-zinc-600">{worker.title}</p>

                          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-zinc-600">
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-4 w-4" /> {worker.rating} ({worker.reviews} reviews)
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-4 w-4" /> {worker.city}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 className="h-4 w-4" /> {worker.jobs} jobs
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="min-w-[120px] text-left md:text-right">
                        <p className="text-2xl font-semibold">${worker.rate}<span className="text-sm font-normal text-zinc-500">/hr</span></p>
                        <Button className="mt-3 w-full rounded-2xl md:w-auto" onClick={() => handleWorkerSelect(worker)}>
                          View profile
                        </Button>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-6 text-zinc-600">{worker.bio}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {worker.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="rounded-xl">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </ScreenWrapper>
      )}

      {screen === "profile" && selectedWorker && (
        <ScreenWrapper>
          <Button variant="ghost" className="mb-4 px-0 text-zinc-600" onClick={() => setScreen("workers")}>
            ← Back to list
          </Button>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="rounded-3xl shadow-sm">
              <CardContent className="p-8">
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-zinc-900 text-2xl font-semibold text-white">
                      {selectedWorker.avatar}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-3xl font-semibold tracking-tight">{selectedWorker.name}</h2>
                        <Badge className="rounded-xl">Top Tasker</Badge>
                      </div>
                      <p className="mt-1 text-zinc-600">{selectedWorker.title}</p>
                      <div className="mt-4 flex flex-wrap gap-4 text-sm text-zinc-600">
                        <span className="inline-flex items-center gap-1"><Star className="h-4 w-4" /> {selectedWorker.rating} rating</span>
                        <span className="inline-flex items-center gap-1"><MessageSquare className="h-4 w-4" /> {selectedWorker.reviews} reviews</span>
                        <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {selectedWorker.city}</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl border bg-zinc-50 px-5 py-4">
                    <p className="text-sm text-zinc-500">Hourly rate</p>
                    <p className="text-3xl font-semibold">${selectedWorker.rate}<span className="text-sm font-normal text-zinc-500">/hr</span></p>
                  </div>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-lg font-semibold">About</h3>
                    <p className="mt-3 leading-7 text-zinc-600">{selectedWorker.about}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Skills</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedWorker.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="rounded-xl px-3 py-1">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  <Card className="rounded-3xl border bg-zinc-50 shadow-none">
                    <CardContent className="p-5">
                      <p className="text-sm text-zinc-500">Completed jobs</p>
                      <p className="mt-1 text-2xl font-semibold">{selectedWorker.jobs}</p>
                    </CardContent>
                  </Card>
                  <Card className="rounded-3xl border bg-zinc-50 shadow-none">
                    <CardContent className="p-5">
                      <p className="text-sm text-zinc-500">Response time</p>
                      <p className="mt-1 text-2xl font-semibold">~15 min</p>
                    </CardContent>
                  </Card>
                  <Card className="rounded-3xl border bg-zinc-50 shadow-none">
                    <CardContent className="p-5">
                      <p className="text-sm text-zinc-500">Repeat clients</p>
                      <p className="mt-1 text-2xl font-semibold">68%</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle>Book this professional</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">Date</label>
                  <Input
                    type="date"
                    className="rounded-2xl"
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm((prev) => ({ ...prev, date: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Time</label>
                  <Input
                    type="time"
                    className="rounded-2xl"
                    value={bookingForm.time}
                    onChange={(e) => setBookingForm((prev) => ({ ...prev, time: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Address</label>
                  <Input
                    className="rounded-2xl"
                    placeholder="Enter service address"
                    value={bookingForm.address}
                    onChange={(e) => setBookingForm((prev) => ({ ...prev, address: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Task details</label>
                  <textarea
                    className="min-h-[110px] w-full rounded-2xl border bg-background px-3 py-2 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2"
                    placeholder="Describe what needs to be done"
                    value={bookingForm.details}
                    onChange={(e) => setBookingForm((prev) => ({ ...prev, details: e.target.value }))}
                  />
                </div>

                <Button className="w-full rounded-2xl" size="lg" onClick={() => setScreen("booking") }>
                  Continue to confirmation
                </Button>
              </CardContent>
            </Card>
          </div>
        </ScreenWrapper>
      )}

      {screen === "booking" && selectedWorker && (
        <ScreenWrapper>
          <Button variant="ghost" className="mb-4 px-0 text-zinc-600" onClick={() => setScreen("profile")}>
            ← Back to profile
          </Button>

          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Booking confirmation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5 text-sm text-zinc-600">
                <div className="rounded-3xl border bg-zinc-50 p-5">
                  <h3 className="text-base font-semibold text-zinc-900">Selected professional</h3>
                  <p className="mt-2">{selectedWorker.name} · {selectedWorker.title}</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border p-5">
                    <p className="text-sm text-zinc-500">Date</p>
                    <p className="mt-1 text-base font-semibold text-zinc-900">{bookingForm.date || "Select a date"}</p>
                  </div>
                  <div className="rounded-3xl border p-5">
                    <p className="text-sm text-zinc-500">Time</p>
                    <p className="mt-1 text-base font-semibold text-zinc-900">{bookingForm.time || "Select a time"}</p>
                  </div>
                </div>
                <div className="rounded-3xl border p-5">
                  <p className="text-sm text-zinc-500">Address</p>
                  <p className="mt-1 text-base font-semibold text-zinc-900">{bookingForm.address || "Enter an address"}</p>
                </div>
                <div className="rounded-3xl border p-5">
                  <p className="text-sm text-zinc-500">Task details</p>
                  <p className="mt-1 leading-7 text-zinc-900">{bookingForm.details || "No extra details provided."}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle>Order summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600">Hourly rate</span>
                  <span className="font-medium">${selectedWorker.rate}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600">Estimated duration</span>
                  <span className="font-medium">2 hours</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600">Service fee</span>
                  <span className="font-medium">$8</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Estimated total</span>
                    <span className="text-2xl font-semibold">${selectedWorker.rate * 2 + 8}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-500">This is a demo estimate for academic presentation purposes.</p>
                </div>

                <Button size="lg" className="mt-2 w-full rounded-2xl" onClick={handleConfirmBooking}>
                  Confirm booking
                </Button>
              </CardContent>
            </Card>
          </div>
        </ScreenWrapper>
      )}

      {screen === "tasks" && (
        <ScreenWrapper>
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">My tasks</h2>
              <p className="mt-1 text-zinc-600">Track upcoming and completed service bookings.</p>
            </div>
            <Button className="rounded-2xl" onClick={() => setScreen("home")}>Book a new service</Button>
          </div>

          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="mb-6 rounded-2xl">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="all">All tasks</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              <TaskList items={bookings.filter((b) => b.status === "Upcoming")} />
            </TabsContent>
            <TabsContent value="completed">
              <TaskList items={bookings.filter((b) => b.status === "Completed")} />
            </TabsContent>
            <TabsContent value="all">
              <TaskList items={bookings} />
            </TabsContent>
          </Tabs>
        </ScreenWrapper>
      )}
    </div>
  );
}

function TaskList({ items }) {
  if (!items.length) {
    return (
      <Card className="rounded-3xl shadow-sm">
        <CardContent className="flex min-h-[220px] flex-col items-center justify-center p-8 text-center">
          <Clock3 className="h-10 w-10 text-zinc-400" />
          <h3 className="mt-4 text-xl font-semibold">No tasks found</h3>
          <p className="mt-2 max-w-md text-sm text-zinc-600">Create a booking to populate this section and demonstrate the marketplace flow.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {items.map((booking) => (
        <Card key={booking.id} className="rounded-3xl shadow-sm">
          <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold">{booking.workerName}</h3>
                <Badge variant={booking.status === "Upcoming" ? "default" : "secondary"} className="rounded-xl">
                  {booking.status}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-zinc-600">{booking.category}</p>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-zinc-600">
                <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" /> {booking.date}</span>
                <span className="inline-flex items-center gap-1"><Clock3 className="h-4 w-4" /> {booking.time}</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {booking.address}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="rounded-2xl">Details</Button>
              <Button className="rounded-2xl">Support</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default App;
