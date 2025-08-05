import { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  SafeAreaView,
} from "react-native";
import "../global.css";

export default function Index() {
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  return (
    // 리액트 네이티브에서 <View> 컴포넌트는 html의 <div>나 <section> 태그와 비슷한 역할을 합니다.
    // View 컴포넌트는 레이아웃을 구성하는 기본 단위입니다.
    // 다른 컴포넌트를 감싸는 컨테이너의 역할을 수행합니다.

    // 리액트 네이티브에서 Text 컴포넌트는 html의 <p>, <span>, <h1~6> 등 텍스트 관련 태그의 역할을 합니다.
    // 리액트 네이티브에서는 Text 컴포넌트 안에 텍스트를 넣어야 텍스트가 화면에 보입니다.

    // 리액트 네이티브에서 Image 컴포넌트는 html의 <img>와 동일한 기능을 수행합니다.
    // 네트워크 또는 로컬 환경의 이미지를 출력합니다.

    // TextInput 컴포넌트는 HTML의 input 태그에 해당합니다.
    // 사용자의 입력을 받을 수 있는 컴포넌트입니다.

    // Pressable은 html의 button 태그와 유사한 역할을 합니다.
    //

    // TouchableOpacity 컴포넌트도 html의 button과 유사한 역할을 합니다.
    // 터치 시 시각적으로 투명도가 낮아지는 효과가 있습니다.
    // 커스텀 버튼을 만들 때 널리 사용되는 컴포넌트입니다.

    // 리액트 네이티브에서 ScrollView 컴포넌트는 overflow scroll이 내장된 div태그의 역할을 합니다.
    // ScrollView 컴포넌트는 일반적으로 부모 View 컴포넌트가 차지한 영역만큼 렌더링됩니다.

    // Modal 컴포넌트는 HTML의 dialog나 css로 구현하는 팝업 레이어와 유사합니다.
    // 기본적으로 화면 전체를 덮는 전환 가능한 창을 렌더링합니다.
    //
    // 리액트 네이티브에서 SafetyView 컴포넌트는
    // 기기별 안전한 영역(SafetyArea) 안에 콘텐츠를 배치하도록 보장해주는 역할을 합니다.
    // 특히 아이폰 X 이후의 노치, 상태바, 홈 인디케이터 등이 있는 기기에서 중요합니다.
    // SafetyAreaView는 기기의 화면 중 콘텐츠가 시스템 UI에 가려지지 않도록 보호해주는 레이아웃 컴포넌트입니다.

    <SafeAreaView className="w-full h-full">
      <View className="p-4 flex-1 flex flex-col justify-center items-center gap-3">
        <Image
          className="rounded-lg w-full aspect-video"
          src="https://picsum.photos/300?random=1"
        />
        <Text>Hello world!</Text>

        <TextInput placeholder="아무거나 입력하세요"></TextInput>

        <Pressable
          onPress={() => alert("버튼이 눌렸습니다.")}
          className="bg-blue-400 px-4 py-2 rounded-md"
        >
          <Text>버튼</Text>
        </Pressable>

        <TouchableOpacity className="bg-rose-400 px-4 py-2 rounded-md">
          <Text>
            <Text className="font-[menlo]">TouchableOpacity</Text> 버튼
          </Text>
        </TouchableOpacity>

        <ScrollView className="bg-green-200 w-full p-2 rounded-lg">
          {new Array(20).fill(null).map((_, index) => (
            <Text key={index}>{index + 1}</Text>
          ))}
        </ScrollView>

        <Text>
          <Text className="font-[menlo]">ScrollView</Text>
          에는 자체적으로
          <Text className="font-[menlo]">flex-1</Text> 속성이 있는듯?
        </Text>

        <Pressable onPress={() => setModalVisible(true)}>
          <Text>Modal 창 열기</Text>
        </Pressable>

        <Modal visible={modalVisible} animationType="slide">
          <SafeAreaView>
            <Text>모달 창 화면입니다.</Text>

            <Pressable onPress={() => setModalVisible(false)}>
              <Text>Modal 창 닫기</Text>
            </Pressable>
          </SafeAreaView>
        </Modal>
      </View>
    </SafeAreaView>
  );
}
