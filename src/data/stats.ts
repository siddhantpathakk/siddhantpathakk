/** Finds the figures worth highlighting. Years and digits inside names do not match. */
const NUMBER = String.raw`\d+(?:,\d{3})*(?:\.\d+)?`;
const UNIT = String.raw`(?:million|seconds?|minutes?|days|unattended runs|live sources|model families|levels|Premier League matches|issues|pages|questions|teams|applications|matches|baselines|datasets|departments|staff|users|live workflows)\b`;
const STAT = new RegExp(
  String.raw`(?<![\w.,/-])(~?(?:` +
    String.raw`\d+ to \d+ seconds|` +
    `${NUMBER}(?:%|[KM]\\+?|\\+)(?: ${UNIT})?|` +
    String.raw`\d{1,3}(?:,\d{3})+(?: ${UNIT})?|` +
    `${NUMBER}[ -]${UNIT}` +
    String.raw`))(?![\w])`,
);

/** Even items are plain text, odd items are figures. */
export const splitStats = (text: string): string[] => text.split(new RegExp(STAT, 'g'));
