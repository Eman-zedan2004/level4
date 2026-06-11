import { useTranslation } from "react-i18next";
import ReactLoading from "react-loading";
import Model from "shared/Model";

export default function TaskModel({
  closeModel,
  titleInput,
  detailsInput,
  addBTN,
  submitBTN,
  title,
  subTask,
  array,
  showLoading,
}) {
  const { t } = useTranslation();
  
  return (
    <Model closeModel={closeModel}>
      <div className="task-model">
        <input
          onChange={(eo) => {
            titleInput(eo);
          }}
          type="text"
          placeholder={t('task')}
          required
          value={title}
        />
        <div className="sub-task">
          <input
            onChange={(eo) => {
              detailsInput(eo);
            }}
            type="text"
            placeholder={t('subtask')}
            value={subTask}
            required
          />
          <button
            onClick={(eo) => {
              addBTN(eo);
            }}
          >
            {t('add')}
          </button>
        </div>
        {array.map((item) => (
          <li>{item}</li>
        ))}
        <button
          onClick={async (eo) => {
            submitBTN(eo);
          }}
        >
          {showLoading ? (
            <ReactLoading
              type={"spokes"}
              color={"white"}
              height={20}
              width={20}
            />
          ) : (
            t('submit')
          )}
        </button>
      </div>
    </Model>
  );
}
