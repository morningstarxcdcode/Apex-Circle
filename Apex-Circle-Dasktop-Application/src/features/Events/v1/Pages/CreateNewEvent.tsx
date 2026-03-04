import { getTheme } from "../../../../config/them.config";
import DateAndSchedule from "../Sections/DateAndSchedule";
import Event_Basic_Info from "../Sections/Event_Basic_Info";
import Event_Header from "../Sections/Event_Header";

const CreateNewEvent = () => {
  let theme = getTheme("light");

  return (
    <div
      className="w-full flex flex-col"
      style={{ background: theme.background.secondary }}
    >
      <Event_Header />
      <div className="flex w-full p-[2vw]  gap-5">
        <div className="w-[65%] h-screen ">
          <Event_Basic_Info />
          <DateAndSchedule />
        </div>
        <div className="w-[35%] h-screen "></div>
      </div>
    </div>
  );
};

export default CreateNewEvent;
