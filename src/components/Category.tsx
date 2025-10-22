import moment from "moment";
import { Text } from "../components/atoms/text/Text";
import { Icon } from "./atoms";
import { colors } from "../theme/tokens";

interface listProp {
  title: string;
  value: number;
  icon: string;
  color: string;
}

const Category = () => {
  const now = moment();
  const jsDate = now.toDate()?.getDate();
  const jsMonth = now.toDate()?.getMonth();
  const list = [
    {
      id: 1,
      title: "Health",
      value: 6,
      icon: "heart",
      color: colors.healthBg,
    },
    {
      id: 2,
      title: "Work",
      value: 5,
      icon: "work",
      color: colors.workBg,
    },
    {
      id: 3,
      title: "Mental Health",
      value: 4,
      icon: "mind",
      color: colors.mentalBg,
    },
    {
      id: 4,
      title: "Others",
      value: 13,
      icon: "other",
      color: colors.white,
    },
  ];

  return (
    <section>
      <div
        style={{
          display: "flex",
        }}
      >
        <Text variant="titleLarge">Today</Text>
        <Text
          style={{ paddingLeft: "15px" }}
          color="textSecondary"
          variant="titleMedium"
        >
          {jsDate + " " + jsMonth}
        </Text>
      </div>
      <div
        style={{
          paddingTop: "10px",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "5px",
        }}
      >
        {list?.map((section: listProp) => {
          return (
            <div
              style={{
                background: section?.color,
                padding: "20px",
                borderRadius: "10px",
                border: "1px solid transparent",
              }}
            >
              <Icon name={section?.icon as any} />
              <div
                style={{
                  paddingTop: "5px",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <Text variant="subtitle">{section?.value}</Text>
                <Text variant="caption" color="textSecondary">
                  {section?.title}
                </Text>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Category;
