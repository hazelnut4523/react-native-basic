export interface Place {
  /// 장소명
  title: string;

  /// 지번 주소
  address: string;

  /// 도로명 주소
  roadAddress: string;

  /// 전화번호
  phone?: string;

  /// 링크
  link?: URL;

  /// 카테고리
  category: string;

  /// 위도 (y)
  latitude: number;

  /// 경도 (x)
  longitude: number;
}
