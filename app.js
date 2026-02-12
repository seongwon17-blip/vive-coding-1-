(function () {
  'use strict';

  var VISUAL_ASSETS = {
    '쁘띠': { url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400', caption: '보톡스·필러 시술과 잘 어울리는 클린 뷰티 이미지' },
    '레이저': { url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400', caption: '레이저·피부 케어 감성 이미지' },
    '수술': { url: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=400', caption: '신뢰감 있는 병원·상담 분위기' },
    '피부관리': { url: 'https://images.unsplash.com/photo-1560750588-73207bcf3fe8?w=400', caption: '리프팅·스킨케어 시즌 감성 이미지' }
  };

  var messages = [
    {
      category: '쁘띠',
      tpo: '예약 확정',
      tone: '친절하고 부드러운',
      title: '예약 확정 및 내원 안내 (신뢰감 형성)',
      content: '[OOO 성형외과/피부과] 예약 안내\n안녕하세요, [고객명]님! 설레는 변화의 시작을 저희와 함께해주셔서 감사합니다.\n\n일시: 2026년 2월 15일 14:00\n오시는 길: [지도 링크]\n\n안내사항: 원활한 상담을 위해 10분 전 내원을 부탁드립니다. 주차는 건물 뒤편 전용 주차장을 이용해 주세요.',
      variantPolite: '[OOO 성형외과/피부과] 예약 안내\n[고객명]님, 안녕하십니까. 예약이 확정되어 안내 말씀 드립니다.\n\n일시: 2026년 2월 15일 14:00\n오시는 길: [지도 링크]\n\n원활한 상담을 위하여 10분 전 내원 부탁드리며, 주차는 건물 뒤편 전용 주차장을 이용해 주시기 바랍니다.',
      variantFriendly: '[OOO 성형외과/피부과] 예약됐어요!\n[고객명]님 안녕하세요~ 함께해주셔서 정말 감사해요.\n\n📅 2월 15일 (토) 오후 2시\n📍 [지도 링크]\n\n10분 일찍 오시면 여유 있게 상담받으실 수 있어요. 주차는 뒤편 전용 주차장 이용해 주세요!'
    },
    {
      category: '쁘띠',
      tpo: '예약 확정',
      tone: '전문적이고 신뢰감 있는',
      title: '예약 확정 – 보톡스/필러 상담',
      content: '[OOO 성형외과] 예약 확정 안내\n[고객명]님, 안녕하세요.\n\n보톡스/필러 상담 예약이 확정되었습니다.\n일시: [날짜] [시간]\n장소: [병원명] [주소]\n\n상담 전 피부 상태를 유지해 주시고, 당일 10분 전 내원 부탁드립니다. 문의: [연락처]'
    },
    {
      category: '쁘띠',
      tpo: '시술 직후 주의사항',
      tone: '친절하고 부드러운',
      title: '시술 후 관리 꿀팁 (필러/보톡스)',
      content: '[OOO 피부과] 시술 후 관리 꿀팁!\n[고객명]님, 오늘 시술받으시느라 고생 많으셨습니다. 효과를 높이기 위해 이것만은 꼭 지켜주세요!\n\n• 당일 세안은 가볍게, 음주와 사우나는 1주일간 피해주세요.\n• 시술 부위에 멍이나 붓기가 생길 수 있으나 3~5일 내로 자연스럽게 사라집니다.\n• 외출 시 자외선 차단제는 필수입니다.\n\n불편한 점이 생기시면 언제든 채널톡으로 문의주세요!',
      variantPolite: '[OOO 피부과] 시술 후 관리 안내\n[고객명]님, 시술 수고 많으셨습니다. 효과 극대화를 위해 아래 사항을 준수해 주시기 바랍니다.\n\n· 당일 세안은 가볍게 하시고, 1주일간 음주·사우나를 피해 주세요.\n· 시술 부위 멍·붓기는 3~5일 내 자연 소실됩니다.\n· 외출 시 자외선 차단제 사용을 권장드립니다.\n\n문의사항은 채널톡으로 연락 부탁드립니다.',
      variantFriendly: '[OOO 피부과] 시술 후 꿀팁 💡\n[고객명]님 오늘 고생 많으셨어요! 효과 UP을 위해 잠깐만 챙겨주세요~\n\n✨ 세안은 가볍게, 일주일간 음주·사우나 NO\n✨ 멍/붓기는 3~5일이면 자연스럽게 내려가요\n✨ 자외선 차단 꼭! 불편하시면 채널톡으로 편하게 문의해 주세요!'
    },
    {
      category: '쁘띠',
      tpo: '리터치 시기 안내',
      tone: '혜택 중심의 강렬한',
      title: '재방문 유도 – 보톡스 리터치',
      content: '[OOO 성형외과] [고객명]님, 예쁨 유지하고 계신가요?\n보톡스 시술을 받으신 지 벌써 4개월이 지났습니다. 근육의 힘이 다시 돌아오기 전, 지금이 바로 \'가장 자연스러운 효과\'를 연장할 골든타임입니다!\n\n[고객명]님 전용 재방문 혜택: 이 문자를 보여주시면 [시술명] 10% 할인 (이번 달 말까지)\n빠른 예약: [예약 링크]'
    },
    {
      category: '쁘띠',
      tpo: '시술 1주일 후 안부',
      tone: '친절하고 부드러운',
      title: '시술 1주일 후 안부 (보톡스/필러)',
      content: '[OOO 피부과] [고객명]님, 한 주 잘 지내고 계신가요?\n지난 시술 후 붓기나 멍이 많이 가라앉으셨을 거예요. 효과가 더 선명해지는 2주차까지 자외선 차단만 꼭 챙겨주세요!\n\n궁금한 점 있으시면 편하게 연락 주세요. 다음 예쁜 만남을 기다릴게요.'
    },
    {
      category: '레이저',
      tpo: '예약 확정',
      tone: '전문적이고 신뢰감 있는',
      title: '레이저 시술 예약 확정',
      content: '[OOO 피부과] 레이저 시술 예약 확정\n[고객명]님, 레이저 토닝/제모 예약이 확정되었습니다.\n\n일시: [날짜] [시간]\n시술 전: 시술 부위 제모 금지, 화장은 세안 후 내원해 주세요.\n\n당일 10분 전 내원 부탁드립니다. [지도 링크]'
    },
    {
      category: '레이저',
      tpo: '내원 전날 안내',
      tone: '친절하고 부드러운',
      title: '내원 전날 안내 (레이저)',
      content: '[OOO 피부과] 내일 뵐게요!\n[고객명]님, 내일 레이저 시술 예정이에요. 잊지 않으시도록 알려드려요.\n\n✓ 시술 부위는 제모하지 말아 주세요.\n✓ 당일 화장은 가볍게 세안 후 오시면 됩니다.\n✓ 직사광선 피해 주시고, 편한 복장으로 오세요.\n\n내일 만나요!'
    },
    {
      category: '레이저',
      tpo: '시술 직후 주의사항',
      tone: '전문적이고 신뢰감 있는',
      title: '레이저 시술 후 주의사항',
      content: '[OOO 피부과] 레이저 시술 후 관리 안내\n[고객명]님, 시술 수고 많으셨습니다.\n\n• 당일~3일: 세안은 가볍게, 사우나·찜질방·과도한 운동 자제\n• 1주일: 자외선 차단 필수, 시술 부위 긁지 마세요\n• 제모 레이저: 시술 부위 털이 일시적으로 굵어 보일 수 있으며, 재시술 후 정리됩니다\n\n이상 반응 시 병원으로 연락 부탁드립니다. [연락처]'
    },
    {
      category: '레이저',
      tpo: '리터치 시기 안내',
      tone: '혜택 중심의 강렬한',
      title: '재방문 유도 – 레이저 패키지',
      content: '[OOO 피부과] [고객명]님, 레이저 효과 꾸준히 관리하세요!\n토닝/제모는 꾸준한 관리가 핵심이에요. 이번 달 재방문 시 1회 추가 세션 50% 할인!\n\n기간: [이번 달 말까지]\n예약: [예약 링크] 또는 전화 [연락처]\n\n곧 연락 드릴게요!'
    },
    {
      category: '수술',
      tpo: '예약 확정',
      tone: '전문적이고 신뢰감 있는',
      title: '수술 상담 예약 확정 (눈/코)',
      content: '[OOO 성형외과] 수술 상담 예약 확정\n[고객명]님, 눈/코 수술 상담 예약이 확정되었습니다.\n\n일시: [날짜] [시간]\n준비사항: 이전 수술·시술 이력, 복용 중인 약이 있으시면 알려주세요.\n\n당일 15분 전 내원 부탁드립니다. [지도 링크] [연락처]'
    },
    {
      category: '수술',
      tpo: '내원 전날 안내',
      tone: '친절하고 부드러운',
      title: '수술 전날 안내',
      content: '[OOO 성형외과] [고객명]님, 내일 상담 뵐게요!\n긴장되시겠지만 편하게 오세요. 저희가 차근차근 설명해 드릴게요.\n\n✓ 당일 금식 필요 시 별도 안내드립니다.\n✓ 편한 복장, 평소 화장 스타일 참고용 사진 있으시면 좋아요.\n✓ 동행 가족·지인 동반 가능합니다.\n\n내일 만나요!'
    },
    {
      category: '수술',
      tpo: '시술 직후 주의사항',
      tone: '전문적이고 신뢰감 있는',
      title: '수술 후 주의사항 (눈/코)',
      content: '[OOO 성형외과] 수술 후 관리 안내\n[고객명]님, 수술 수고 많으셨습니다.\n\n• 붓기·멍: 1~2주에 걸쳐 서서히 감소합니다. 냉찜질 권장.\n• 세안: 의료진 안내에 따라 시기 조절해 주세요.\n• 음주·흡연: 회복 전까지 자제 부탁드립니다.\n• 재검진: [재검진 일정] 꼭 지켜 주세요.\n\n긴급 시 [연락처]로 연락 부탁드립니다.'
    },
    {
      category: '수술',
      tpo: '시술 1주일 후 안부',
      tone: '친절하고 부드러운',
      title: '수술 1주일 후 안부',
      content: '[OOO 성형외과] [고객명]님, 일주일 잘 보내고 계신가요?\n붓기가 조금씩 내려가고 계실 거예요. 무리하지 마시고 재검진 일정만 꼭 지켜주세요!\n\n궁금한 점 있으시면 언제든 연락 주세요. 빠른 회복을 응원할게요.'
    },
    {
      category: '피부관리',
      tpo: '예약 확정',
      tone: '친절하고 부드러운',
      title: '피부관리 예약 확정 (리프팅/스킨부스터)',
      content: '[OOO 피부과] 예약 안내\n[고객명]님, 리프팅/스킨부스터 예약 감사해요!\n\n일시: [날짜] [시간]\n오시기 전 세안만 해 주시면 됩니다. 10분 전 내원 부탁드려요.\n\n오시는 길: [지도 링크]'
    },
    {
      category: '피부관리',
      tpo: '시술 직후 주의사항',
      tone: '친절하고 부드러운',
      title: '시술 후 관리 (리프팅/스킨부스터)',
      content: '[OOO 피부과] 시술 후 관리 꿀팁!\n[고객명]님, 오늘 시술받으시느라 고생 많으셨습니다. 효과를 높이기 위해 이것만은 꼭 지켜주세요!\n\n• 당일 세안은 가볍게, 음주와 사우나는 1주일간 피해주세요.\n• 시술 부위에 멍이나 붓기가 생길 수 있으나 3~5일 내로 자연스럽게 사라집니다.\n• 외출 시 자외선 차단제는 필수입니다.\n\n불편한 점이 생기시면 언제든 채널톡으로 문의주세요!'
    },
    {
      category: '피부관리',
      tpo: '시술 1주일 후 안부',
      tone: '전문적이고 신뢰감 있는',
      title: '피부관리 1주일 후 안부',
      content: '[OOO 피부과] [고객명]님, 시술 후 1주일 안부\n리프팅/스킨부스터 시술 후 피부가 안정되는 시기입니다. 자외선 차단과 보습 관리만 꼭 이어가 주세요.\n\n다음 시술 권장 시기가 되면 안내 드리겠습니다. 문의: [연락처]'
    },
    {
      category: '피부관리',
      tpo: '리터치 시기 안내',
      tone: '혜택 중심의 강렬한',
      title: '재방문 유도 – 스킨부스터 시리즈',
      content: '[OOO 피부과] [고객명]님, 피부 시즌 관리할 시간!\n스킨부스터 효과를 오래 유지하려면 주기적인 케어가 중요해요. 이번 달 2회차 방문 시 20% 할인!\n\n기간: [이번 달 말까지]\n예약: [예약 링크]\n\n곧 연락 드릴게요!'
    },
    {
      category: '쁘띠',
      tpo: '내원 전날 안내',
      tone: '친절하고 부드러운',
      title: '내원 전날 안내 (보톡스/필러)',
      content: '[OOO 피부과] 내일 뵐게요!\n[고객명]님, 내일 보톡스/필러 시술 예정이에요.\n\n✓ 당일 아침까지 해당 부위 마사지·과도한 스크럽 자제해 주세요.\n✓ 화장은 세안 후 오시면 됩니다.\n✓ 편한 옷으로 오세요!\n\n내일 만나요.'
    },
    {
      category: '레이저',
      tpo: '시술 1주일 후 안부',
      tone: '친절하고 부드러운',
      title: '레이저 시술 1주일 후 안부',
      content: '[OOO 피부과] [고객명]님, 한 주 잘 지내고 계신가요?\n레이저 시술 후 피부가 조금씩 정리되는 시기예요. 자외선 차단 꼭 챙기시고, 건드리지 마세요!\n\n궁금한 점 있으시면 편하게 연락 주세요.'
    },
    {
      category: '수술',
      tpo: '리터치 시기 안내',
      tone: '혜택 중심의 강렬한',
      title: '재검진·추가 시술 안내',
      content: '[OOO 성형외과] [고객명]님, 재검진 받으셨나요?\n수술 후 회복이 잘 되고 계신지 확인이 필요해요. 이번 달 재검진 예약 시 [추가 시술/케어] 10% 할인!\n\n예약: [예약 링크] [연락처]'
    }
  ];

  var categorySelect = document.getElementById('category');
  var tpoSelect = document.getElementById('tpo');
  var toneSelect = document.getElementById('tone');
  var btnSearch = document.getElementById('btnSearch');
  var resultList = document.getElementById('resultList');
  var btnFilterOpen = document.getElementById('btnFilterOpen');
  var btnFilterClose = document.getElementById('btnFilterClose');
  var floatingFilter = document.getElementById('floatingFilter');
  var filterOverlay = document.getElementById('filterOverlay');
  var btnTheme = document.getElementById('btnTheme');
  var previewAside = document.getElementById('previewAside');
  var kakaoText = document.getElementById('kakaoText');
  var kakaoTime = document.getElementById('kakaoTime');
  var visualAssetPlaceholder = document.getElementById('visualAssetPlaceholder');
  var visualAssetImgWrap = document.getElementById('visualAssetImgWrap');
  var visualAssetImg = document.getElementById('visualAssetImg');
  var visualCaptionBottom = document.getElementById('visualCaptionBottom');

  var selectedCard = null;
  var selectedMessage = null;
  var currentVariant = 'default';

  function getSelected(key) {
    var el = key === 'category' ? categorySelect : key === 'tpo' ? tpoSelect : toneSelect;
    return (el && el.value) ? el.value.trim() : '';
  }

  function filterMessages() {
    var category = getSelected('category');
    var tpo = getSelected('tpo');
    var tone = getSelected('tone');
    return messages.filter(function (m) {
      if (category && m.category !== category) return false;
      if (tpo && m.tpo !== tpo) return false;
      if (tone && m.tone !== tone) return false;
      return true;
    });
  }

  function copyToClipboard(text, btn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } finally { document.body.removeChild(ta); }
    }
    var label = btn.textContent;
    btn.textContent = '복사됨';
    btn.classList.add('copied');
    setTimeout(function () { btn.textContent = label; btn.classList.remove('copied'); }, 1500);
  }

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function getDisplayContent(msg) {
    if (!msg) return '';
    if (currentVariant === 'polite' && msg.variantPolite) return msg.variantPolite;
    if (currentVariant === 'friendly' && msg.variantFriendly) return msg.variantFriendly;
    return msg.content;
  }

  function updatePreview(msg) {
    if (!msg) {
      kakaoText.textContent = '문구를 선택하면 여기에 카카오톡처럼 표시됩니다.';
      kakaoTime.textContent = '오후 2:00';
      if (visualAssetImgWrap) visualAssetImgWrap.hidden = true;
      if (visualAssetImg) visualAssetImg.removeAttribute('src');
      if (visualAssetPlaceholder) visualAssetPlaceholder.hidden = false;
      return;
    }
    var text = getDisplayContent(msg);
    kakaoText.textContent = text;
    var now = new Date();
    var hour = now.getHours();
    var min = now.getMinutes();
    kakaoTime.textContent = (hour > 12 ? '오후 ' + (hour - 12) : '오전 ' + hour) + ':' + (min < 10 ? '0' : '') + min;

    var asset = VISUAL_ASSETS[msg.category];
    if (asset && asset.url) {
      visualAssetImg.src = asset.url;
      visualAssetImg.alt = asset.caption || '';
      if (visualCaptionBottom) visualCaptionBottom.textContent = asset.caption || '';
      if (visualAssetImgWrap) visualAssetImgWrap.hidden = false;
      if (visualAssetPlaceholder) visualAssetPlaceholder.hidden = true;
    } else {
      if (visualAssetImgWrap) visualAssetImgWrap.hidden = true;
      visualAssetImg.removeAttribute('src');
      if (visualAssetPlaceholder) visualAssetPlaceholder.hidden = false;
    }
  }

  function setTheme(dark) {
    if (dark) {
      document.body.setAttribute('data-theme', 'dark');
      if (btnTheme) btnTheme.setAttribute('aria-label', '라이트 모드로 전환');
    } else {
      document.body.removeAttribute('data-theme');
      if (btnTheme) btnTheme.setAttribute('aria-label', '다크 모드로 전환');
    }
    try { localStorage.setItem('crm-theme', dark ? 'dark' : 'light'); } catch (e) {}
  }

  function openFilter() {
    if (floatingFilter) floatingFilter.classList.add('is-open');
    if (filterOverlay) filterOverlay.classList.add('is-open');
  }

  function closeFilter() {
    if (floatingFilter) floatingFilter.classList.remove('is-open');
    if (filterOverlay) filterOverlay.classList.remove('is-open');
  }

  function renderResults(filtered) {
    if (!resultList) return;
    if (!filtered.length) {
      resultList.innerHTML = '<p class="placeholder">선택한 조건에 맞는 문구가 없습니다. 조건을 바꿔 보세요.</p>';
      return;
    }

    resultList.innerHTML = '';
    filtered.forEach(function (m) {
      var tags = [m.category, m.tpo, m.tone].filter(Boolean).join(' · ');
      var card = document.createElement('div');
      card.className = 'result-card';
      card.setAttribute('data-id', m.title);
      card.innerHTML =
        '<div class="result-card-header">' +
        '<span class="result-card-title">' + escapeHtml(m.title) + '</span>' +
        '<span class="result-card-tags"><span class="tag">' + escapeHtml(tags) + '</span></span>' +
        '</div>' +
        '<div class="result-card-body">' +
        '<pre></pre>' +
        '<div class="card-actions">' +
        '<button type="button" class="btn-card btn-copy">복사하기</button>' +
        (m.variantPolite || m.variantFriendly ? '<button type="button" class="btn-card btn-wand" title="문구 스타일 바꾸기"><span class="wand-icon">✨</span> 문구 다듬기</button>' : '') +
        '</div>' +
        '</div>';

      var pre = card.querySelector('pre');
      pre.textContent = m.content;

      card.addEventListener('click', function (e) {
        if (e.target.closest('.btn-card')) return;
        if (selectedCard) selectedCard.classList.remove('selected');
        selectedCard = card;
        selectedMessage = m;
        currentVariant = 'default';
        card.classList.add('selected');
        updatePreview(m);
      });

      var copyBtn = card.querySelector('.btn-copy');
      if (copyBtn) {
        copyBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          copyToClipboard(getDisplayContent(m), copyBtn);
        });
      }

      var wandBtn = card.querySelector('.btn-wand');
      if (wandBtn && (m.variantPolite || m.variantFriendly)) {
        wandBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          var bodyEl = card.querySelector('.result-card-body');
          if (bodyEl) bodyEl.classList.add('wand-active');
          setTimeout(function () { bodyEl.classList.remove('wand-active'); }, 500);

          if (m.variantPolite && m.variantFriendly) {
            if (currentVariant === 'default') currentVariant = 'polite';
            else if (currentVariant === 'polite') currentVariant = 'friendly';
            else currentVariant = 'default';
          } else if (m.variantPolite) {
            currentVariant = currentVariant === 'default' ? 'polite' : 'default';
          } else {
            currentVariant = currentVariant === 'default' ? 'friendly' : 'default';
          }
          var display = getDisplayContent(m);
          pre.textContent = display;
          updatePreview(m);
        });
      }

      resultList.appendChild(card);
    });
  }

  function onSearch() {
    closeFilter();
    var filtered = filterMessages();
    renderResults(filtered);
    selectedCard = null;
    selectedMessage = null;
    currentVariant = 'default';
    updatePreview(null);
  }

  if (btnFilterOpen) btnFilterOpen.addEventListener('click', openFilter);
  if (btnFilterClose) btnFilterClose.addEventListener('click', closeFilter);
  if (filterOverlay) filterOverlay.addEventListener('click', closeFilter);
  if (btnSearch) btnSearch.addEventListener('click', onSearch);

  if (btnTheme) {
    btnTheme.addEventListener('click', function () {
      var isDark = document.body.getAttribute('data-theme') === 'dark';
      setTheme(!isDark);
    });
  }

  try {
    var saved = localStorage.getItem('crm-theme');
    if (saved === 'dark') setTheme(true);
  } catch (e) {}

  onSearch();
})();
