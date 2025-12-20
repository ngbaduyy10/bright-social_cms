export default function DashboardPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Welcome Back, Duy Nguyen!</h1>
      <p className="text-muted-foreground">Welcome to the dashboard. Here you can view your analytics and your statistics.</p>

      {/* <div className="space-y-4 mt-7">
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="bg-white rounded-lg p-4 shadow-sm h-36">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-4 w-20 bg-gray-200 rounded"></div>
                  <div className="h-3 w-16 bg-gray-200 rounded"></div>
                </div>
                <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <div className="h-90 w-full rounded-lg bg-white shadow-sm"></div>
          </div>
          
          <div className="col-span-1">
            <div className="h-90 w-full rounded-lg bg-white shadow-sm"></div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-1">
            <div className="h-90 w-full rounded-lg bg-white shadow-sm"></div>
          </div>
          
          <div className="col-span-2">
            <div className="h-90 w-full rounded-lg bg-white shadow-sm"></div>
          </div>
        </div>
      </div> */}
    </>
  );
}