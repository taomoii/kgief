(function () {
  'use strict';

  function initScheduledCampaignPopup() {

  var scheduledCampaigns = [
    {
      id: 'countdown-2026',
      start: '2026-11-11T00:00:00+08:00',
      end: '2026-12-31T23:59:59+08:00',
      title: '最後倒數！',
      campaignName: '享投資選凱基',
      offerAmount: '$500元',
      offerName: '蝦皮全站優惠券',
      actionText: '立即登錄',
      actionHref: 'https://event.kgi.com.tw/news/event/newoffer/index.aspx#gift',
      deadline: '2026/12/31 23:59止'
    }
    /*,
    {
      id: 'newyear-2027',
      start: '2027-12-31T00:00:00+08:00',
      end: '2027-12-12T00:00:00+08:00',
      title: '新年快樂！',
      campaignName: '享投資選凱基',
      offerAmount: '$300元',
      offerName: '超商禮券',
      actionText: '立即登錄',
      actionHref: 'https://event.kgi.com.tw/news/event/rewards/index.aspx#gifts',
      deadline: '2027/03/31 23:50止'
    }*/
  ];

  function createScheduledPopup() {
    var existingPopup = document.getElementById('scheduledCampaignPopup');
    if (existingPopup) return existingPopup;

    var popupElement = document.createElement('div');
    popupElement.className = 'campaign-popup';
    popupElement.id = 'scheduledCampaignPopup';
    popupElement.hidden = true;
    popupElement.innerHTML = [
      '<div class="popup-bg" data-scheduled-popup-close></div>',
      '<section class="popup-box" role="dialog" aria-modal="true" aria-labelledby="scheduledCampaignPopupTitle" aria-describedby="scheduledCampaignPopupDescription">',
      '  <button class="popup-close" type="button" aria-label="關閉活動訊息" data-scheduled-popup-close>',
      '    <svg class="popup-close-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">',
      '      <path d="M5 5L19 19M19 5L5 19"></path>',
      '    </svg>',
      '  </button>',
      '  <h2 class="popup-title" id="scheduledCampaignPopupTitle"></h2>',
      '  <p class="popup-text" id="scheduledCampaignPopupDescription">',
      '    <span class="popup-name"></span>',
      '    <strong class="popup-offer">',
      '      <span class="popup-amount"></span>',
      '      <span class="popup-gift"></span>',
      '    </strong>',
      '  </p>',
      '  <a class="popup-btn" href="#" id="scheduledCampaignPopupAction">立即登錄</a>',
      '  <p class="popup-deadline"></p>',
      '</section>'
    ].join('');

    document.body.appendChild(popupElement);
    return popupElement;
  }

  var popup = createScheduledPopup();

  var dialog = popup.querySelector('.popup-box');
  var title = popup.querySelector('.popup-title');
  var campaignName = popup.querySelector('.popup-name');
  var offerAmount = popup.querySelector('.popup-amount');
  var offerName = popup.querySelector('.popup-gift');
  var action = popup.querySelector('.popup-btn');
  var deadline = popup.querySelector('.popup-deadline');
  var closeButtons = popup.querySelectorAll('[data-scheduled-popup-close]');
  var successModal = document.getElementById('myModal');
  var previousActiveElement = null;

  function isSuccessModalOpen() {
    return successModal && window.getComputedStyle(successModal).display !== 'none';
  }

  function hasBlockingRegistrationAlert() {
    var pageSource = document.documentElement.innerHTML;
    var alreadyRegistered = /此身分證[^<\r\n]{0,40}完成登錄/.test(pageSource);
    var registeredInAnotherCampaign = /您已登錄活動期間內的[^<\r\n]{0,80}活動[^<\r\n]{0,40}無法重複登錄本活動/.test(pageSource);

    return alreadyRegistered || registeredInAnotherCampaign;
  }

  function shouldBlockCampaignPopup() {
    return window.__systemAlertShown || hasBlockingRegistrationAlert() || isSuccessModalOpen();
  }

  function getActiveCampaign(now) {
    var currentTime = now.getTime();

    return scheduledCampaigns.find(function (campaign) {
      var startTime = new Date(campaign.start).getTime();
      var endTime = new Date(campaign.end).getTime();
      return currentTime >= startTime && currentTime < endTime;
    });
  }

  function closeScheduledPopup(restoreFocus) {
    popup.hidden = true;
    document.documentElement.classList.remove('campaign-popup-open');
    document.body.classList.remove('campaign-popup-open');
    document.removeEventListener('keydown', handleKeydown);

    if (restoreFocus !== false && previousActiveElement && typeof previousActiveElement.focus === 'function') {
      previousActiveElement.focus();
    }
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      closeScheduledPopup();
      return;
    }

    if (event.key !== 'Tab') return;

    var focusableElements = dialog.querySelectorAll('button:not([disabled]), a[href]');
    if (!focusableElements.length) return;

    var firstElement = focusableElements[0];
    var lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  function openScheduledPopup(campaign) {
    if (shouldBlockCampaignPopup()) return;

    previousActiveElement = document.activeElement;
    popup.setAttribute('data-campaign-id', campaign.id);
    title.textContent = campaign.title;
    campaignName.textContent = campaign.campaignName;
    offerAmount.textContent = campaign.offerAmount;
    offerName.textContent = campaign.offerName;
    action.textContent = campaign.actionText;
    action.setAttribute('href', campaign.actionHref);
    deadline.textContent = campaign.deadline;
    popup.hidden = false;
    document.documentElement.classList.add('campaign-popup-open');
    document.body.classList.add('campaign-popup-open');
    document.addEventListener('keydown', handleKeydown);

    window.requestAnimationFrame(function () {
      var closeButton = popup.querySelector('.popup-close');
      if (closeButton) closeButton.focus();
    });
  }

  closeButtons.forEach(function (button) {
    button.addEventListener('click', closeScheduledPopup);
  });

  action.addEventListener('click', closeScheduledPopup);

  if (successModal) {
    var successModalObserver = new MutationObserver(function () {
      if (isSuccessModalOpen() && !popup.hidden) {
        closeScheduledPopup(false);
      }
    });

    successModalObserver.observe(successModal, {
      attributes: true,
      attributeFilter: ['style', 'class']
    });
  }

  var activeCampaign = getActiveCampaign(new Date());

  /* 本機預覽：index_test.html?popupPreview=countdown-2026 */
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    var previewCampaignId = new URLSearchParams(window.location.search).get('popupPreview');
    var previewCampaign = scheduledCampaigns.find(function (item) {
      return item.id === previewCampaignId;
    });

    if (previewCampaign) activeCampaign = previewCampaign;
  }

  if (activeCampaign && !shouldBlockCampaignPopup()) {
    openScheduledPopup(activeCampaign);
  }

  /* 測試用：Console 輸入 showScheduledCampaignPopup('countdown-2026') 或 showScheduledCampaignPopup('newyear-2027') */
  window.showScheduledCampaignPopup = function (campaignId) {
    var campaign = scheduledCampaigns.find(function (item) {
      return item.id === campaignId;
    });

    if (campaign) openScheduledPopup(campaign);
  };

  window.closeScheduledCampaignPopup = closeScheduledPopup;

  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScheduledCampaignPopup, { once: true });
  } else {
    initScheduledCampaignPopup();
  }
})();
