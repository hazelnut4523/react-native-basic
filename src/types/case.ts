interface CourtCase {
  /**
   * 법원명
   *
   * @example "대법원"
   */
  court_name: string;

  /**
   * 소부
   */
  chamber: string;

  /**
   * 사건번호
   *
   * @example "2016도10912"
   */
  case_code: string;

  /**
   * 선고일자
   *
   * @example "2016-01-01"
   */
  decision_date: ISODateString;

  /**
   * 전원합의체 여부
   */
  en_banc: boolean;

  /** 결정종류 */
  decision_type: "판결" | "결정" | "명령";

  /** 사건정보 */
  metadata: Metadata;

  /** 주문 */
  disposition: Paragraph[];

  /** 이유 */
  reasoning: Paragraph[];

  /** 법관 */
  judges: Judge[];
}

/**
 * ISO 8601 날짜 문자열 (YYYY-MM-DD)
 *
 * @example "2025-01-01"
 */
type ISODateString = string;

interface Metadata {
  [key: string]: string;
}

interface Paragraph {
  text: string;

  kind: "paragraph" | "heading";

  citations?: Citation[];

  footnotes?: Footnote[];
}

interface Citation {
  text: string;

  category: "law" | "case";
}

interface Footnote {
  marker: string;

  content: string;
}

interface Judge {
  name: string;

  role: "재판장" | "주심" | "배석판사";
}
