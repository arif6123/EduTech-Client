import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import Curriculum from "@/pages/Course/CurriculumList";
import CourseReviews from "@/pages/Course/CourseReviews";

type CurriculumItem = {
  title: string;
  contents: string[];
  _id?: string;
  id?: string;
};

type Instructor = {
  name: string;
  photo?: string;
  status?: string;
  _id?: string;
  id?: string;
};

type Overview = {
  description?: string;
  requirements?: string[];
  thisCourseIncludes?: string[];
  whatYouWillLearn?: string[];
};

type CourseTabProps = {
  courseId: string;
  overview?: Overview | any;
  curriculum?: CurriculumItem[] | any;
  instructors?: Instructor[] | any;
};

export default function CourseTab({ courseId, overview, curriculum, instructors }: CourseTabProps) {
  
  return (
    <Tabs defaultValue="tab-1" className="">
      <TabsList className="h-auto w-full flex justify-start rounded-none  p-0 bg-slate-100 dark:bg-black mb-4">
        <TabsTrigger
          value="tab-1"
          className="data-[state=active]:after:bg-sky-500 relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
        >
          Overview
        </TabsTrigger>
        <TabsTrigger
          value="tab-2"
          className="data-[state=active]:after:bg-sky-500 relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
        >
          Curriculum
        </TabsTrigger>
        <TabsTrigger
          value="tab-3"
          className="data-[state=active]:after:bg-sky-500 relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
        >
          Instructors
        </TabsTrigger>
        <TabsTrigger
          value="tab-4"
          className="data-[state=active]:after:bg-sky-500 relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
        >
          Reviews &amp; Ratings
        </TabsTrigger>
      </TabsList>
{/* main content here */}
    <div className="border bg-white p-5 dark:border-white/20 dark:bg-black sm:p-8 lg:p-10">
      <TabsContent value="tab-1">
        {/* overview  */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Description</h1>
            <p className=" text-black/80 dark:text-white/80 text-[14px]">
              {overview?.description || "No description available for this course yet."}
            </p>
          </div>
          {/* what you learn  */}
          {overview?.whatYouWillLearn && Array.isArray(overview.whatYouWillLearn) && overview.whatYouWillLearn.length > 0 && (
            <div className="flex flex-col gap-4">
              <h1 className="text-[20px] font-semibold">What you will learn</h1>
              <div className="list-disc list-inside grid grid-cols-2 text-black/80 dark:text-white/80 text-[14px] gap-2">
                {overview.whatYouWillLearn.map((item: string, i: number) => (
                  <p key={i}>✓ {item}</p>
                ))}
              </div>
            </div>
          )}
          {/* requirements  */}
          {overview?.requirements && Array.isArray(overview.requirements) && overview.requirements.length > 0 && (
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold mt-4 text-[20px]">Requirements:</h4>
              <div className="list-disc list-inside text-black/80 dark:text-white/80 text-[14px] gap-2">
                {overview.requirements.map((req: string, i: number) => (
                  <p key={i}>• {req}</p>
                ))}
              </div>
            </div>
          )}
          {/* this course includes  */}
          {overview?.thisCourseIncludes && Array.isArray(overview.thisCourseIncludes) && overview.thisCourseIncludes.length > 0 && (
            <div>
              <h4 className="font-semibold mt-2 text-[20px]">This course includes:</h4>
              <div className="list-disc list-inside grid grid-cols-2 text-black/80 dark:text-white/80 text-[14px] gap-2">
                {overview.thisCourseIncludes.map((item: string, i: number) => (
                  <p key={i}>• {item}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </TabsContent>
      {/* curriculum  */}
      <TabsContent value="tab-2">
        <h1 className="text-2xl font-bold mb-4">Course Content</h1>
        <Curriculum curriculum={Array.isArray(curriculum) ? curriculum : []} />
      </TabsContent>
      {/* instructors  */}
      <TabsContent value="tab-3">
        {Array.isArray(instructors) && instructors.length > 0 ? (
          instructors.map((inst: any, idx: number) => (
            <div key={inst.id || inst._id || idx} className="flex items-center gap-4 mb-4">
              <img
                src={inst.photo || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
                alt={inst.name || "Instructor"}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{inst.name || "Instructor"}</p>
                <p className="text-sm text-muted-foreground">{inst.status || "Lead Instructor"}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="flex items-center gap-4 mb-4">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Instructor"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold">Instructor</p>
              <p className="text-sm text-muted-foreground">Lead Instructor</p>
            </div>
          </div>
        )}
      </TabsContent>
      {/* reviews and ratings */}
      <TabsContent value="tab-4">
        <CourseReviews courseId={courseId} />
      </TabsContent>
    </div>

    </Tabs>
  )
}
