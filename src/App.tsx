import DraftForm from "./components/DraftForm.tsx";
import Header from "./components/ui/Header.tsx";
import {useEffect} from "react";
import {useAppDispatch, useAppSelector} from "./hooks/redux.ts";
import {draftsActions} from "./store/slices/draftsSlice.ts";
import LogsTable from "./components/LogsTable.tsx";

function App() {
    const dispatch = useAppDispatch();
    const draftsCount = useAppSelector(state => state.drafts.items.length);

    useEffect(() => {
        if (draftsCount === 0) dispatch(draftsActions.createDraft(undefined));
    }, [draftsCount, dispatch]);

  return (
      <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 to-white dark:from-bg-dark dark:to-bg-dark text-bg-dark dark:text-white">
          <div className="container mx-auto px-4 py-8">
              <Header />
              <main className="flex flex-col gap-10">
                  <section className="space-y-4">
                      <DraftForm />
                  </section>
                  <section className="space-y-4">
                      <LogsTable />
                  </section>
              </main>
          </div>
      </div>
  )
}

export default App
