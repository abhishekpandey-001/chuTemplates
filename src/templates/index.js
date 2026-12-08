import sorry from "./sorry";
import missyou from "./missYou";
import longdistance from "./longdistance";
import anniversary from "./anniversary";
import birthday from "./birthday";

export const templates = [sorry, missyou, longdistance, anniversary, birthday];

export const getTemplate = (id) => templates.find((t) => t.id === id);