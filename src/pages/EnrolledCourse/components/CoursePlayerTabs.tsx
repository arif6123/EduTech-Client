import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export default function CoursePlayerTabs() {
  
  return (
    <Tabs defaultValue="tab-1" className="">
      <TabsList className="h-auto w-full flex justify-start rounded-none  p-0 bg-slate-100 dark:bg-black mb-4">
        <TabsTrigger
          value="tab-1"
          className="data-[state=active]:after:bg-sky-500 relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
        >
          Notes
        </TabsTrigger>
        <TabsTrigger
          value="tab-2"
          className="data-[state=active]:after:bg-sky-500 relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
        >
          Bookmarks
        </TabsTrigger>
        <TabsTrigger
          value="tab-3"
          className="data-[state=active]:after:bg-sky-500 relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
        >
          Copywrite Warning
        </TabsTrigger>
      </TabsList>
{/* main content here */}
    <div className="p-10 border bg-white dark:bg-black dark:border-2 dark:border-white/20">
      <TabsContent value="tab-1">
        {/* Notes  */}
        <div className="flex flex-col gap-6">
          <div className="tab-content border-base-300 bg-base-100">
          <div>
              <div className='border mt-6 mb-6'></div>
              {/* comment form  */}
              <div className=" mx-auto p-6 bg-gray-100 dark:bg-black rounded-md shadow-md">
              </div>
          </div>
          </div>
        </div>
      </TabsContent>
      {/* Bookmark  */}
      <TabsContent value="tab-2">
      </TabsContent>
      {/* Copywrite Warning  */}
      <TabsContent value="tab-3">
        <h1>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptate officiis repellendus tenetur veritatis nemo dignissimos odio, quae recusandae laboriosam consectetur modi ipsa, magni itaque distinctio cumque totam dolorum atque architecto optio qui cum non illum! Quidem, eaque id quaerat, beatae laborum harum porro ad cum ducimus facere nesciunt autem natus?
        </h1>
      </TabsContent>
    </div>

    </Tabs>
  )
}
